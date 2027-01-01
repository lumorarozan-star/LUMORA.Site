/**
 * LUMORA Private Download Analytics Backend (Cloudflare Worker + D1 — Free Tier)
 *
 * Endpoints:
 *   POST /event/download  — Public ingestion (records version, build, coarse platform, timestamp)
 *   POST /admin/login     — Verifies password with PBKDF2 against Worker secrets; issues signed token
 *   GET  /admin/stats     — Protected by Bearer token; returns total count, daily activity, recent events
 *
 * Required secrets (set via `wrangler secret put`, NEVER hardcode):
 *   ADMIN_PASSWORD_HASH   — Base64 PBKDF2-SHA256 hash (100,000 iterations) of your admin password
 *   ADMIN_PASSWORD_SALT   — Base64 salt used to generate ADMIN_PASSWORD_HASH
 *   SESSION_SECRET        — Random 32+ byte secret used to sign HMAC-SHA256 session tokens
 *
 * Limitation notice:
 *   Counts download *requests* initiated from the website button, not guaranteed APK
 *   installation completions or canceled browser transfers.
 */

const TOKEN_TTL_SECONDS = 60 * 60 * 4; // 4 hours
const ALLOWED_PLATFORMS = new Set(['android', 'desktop', 'other']);

function corsHeaders(env, originHeader) {
  const allowed = env.ALLOWED_ORIGIN || '';
  const allowOrigin =
    originHeader && (originHeader === allowed || originHeader.startsWith('http://localhost'))
      ? originHeader
      : allowed;

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
  };
}

function jsonResponse(body, status, env, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...corsHeaders(env, origin),
    },
  });
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function verifyPassword(password, env) {
  if (!env.ADMIN_PASSWORD_HASH || !env.ADMIN_PASSWORD_SALT) return false;
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const salt = base64ToBytes(env.ADMIN_PASSWORD_SALT);
  const derivedBits = await crypto.subtle.deriveBits(
    {name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256'},
    keyMaterial,
    256
  );
  const actual = new Uint8Array(derivedBits);
  const expected = base64ToBytes(env.ADMIN_PASSWORD_HASH);
  return timingSafeEqual(actual, expected);
}

async function signToken(payloadObj, secret) {
  const encoder = new TextEncoder();
  const payload = btoa(JSON.stringify(payloadObj));
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    {name: 'HMAC', hash: 'SHA-256'},
    false,
    ['sign']
  );
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(payload)));
  return `${payload}.${bytesToBase64(sig)}`;
}

async function verifyToken(token, secret) {
  if (!token || !secret) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sigB64] = parts;
  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      {name: 'HMAC', hash: 'SHA-256'},
      false,
      ['verify']
    );
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      base64ToBytes(sigB64),
      encoder.encode(payload)
    );
    if (!valid) return false;
    const parsed = JSON.parse(atob(payload));
    return typeof parsed.exp === 'number' && parsed.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, {status: 204, headers: corsHeaders(env, origin)});
    }

    // 1. Public event ingestion (stores NO personal data or IP addresses)
    if (request.method === 'POST' && url.pathname === '/event/download') {
      try {
        const body = await request.json();
        const version = String(body.version || '').slice(0, 24).trim();
        const build = String(body.build || '').slice(0, 16).trim();
        const rawPlatform = String(body.platform || 'other').toLowerCase();
        const platform = ALLOWED_PLATFORMS.has(rawPlatform) ? rawPlatform : 'other';

        if (!version || !build) {
          return jsonResponse({error: 'Invalid payload'}, 400, env, origin);
        }

        await env.DB.prepare(
          'INSERT INTO download_events (version, build, platform, created_at) VALUES (?, ?, ?, ?)'
        )
          .bind(version, build, platform, new Date().toISOString())
          .run();

        return jsonResponse({ok: true}, 201, env, origin);
      } catch {
        return jsonResponse({error: 'Malformed request'}, 400, env, origin);
      }
    }

    // 2. Protected admin authentication
    if (request.method === 'POST' && url.pathname === '/admin/login') {
      try {
        const body = await request.json();
        const password = typeof body.password === 'string' ? body.password : '';
        if (!password || !env.SESSION_SECRET) {
          return jsonResponse({error: 'Unauthorized'}, 401, env, origin);
        }
        const ok = await verifyPassword(password, env);
        if (!ok) {
          return jsonResponse({error: 'Invalid credentials'}, 401, env, origin);
        }
        const exp = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS;
        const token = await signToken({role: 'admin', exp}, env.SESSION_SECRET);
        return jsonResponse({token, expiresAt: exp}, 200, env, origin);
      } catch {
        return jsonResponse({error: 'Unauthorized'}, 401, env, origin);
      }
    }

    // 3. Protected admin analytics read
    if (request.method === 'GET' && url.pathname === '/admin/stats') {
      const authHeader = request.headers.get('Authorization') || '';
      const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      const authorized = await verifyToken(token, env.SESSION_SECRET);
      if (!authorized) {
        return jsonResponse({error: 'Unauthorized'}, 401, env, origin);
      }

      const totalRow = await env.DB.prepare(
        'SELECT COUNT(*) AS total FROM download_events'
      ).first();

      const dailyRows = await env.DB.prepare(
        `SELECT substr(created_at, 1, 10) AS day, COUNT(*) AS count
         FROM download_events
         GROUP BY day
         ORDER BY day DESC
         LIMIT 30`
      ).all();

      const recentRows = await env.DB.prepare(
        `SELECT id, version, build, platform, created_at
         FROM download_events
         ORDER BY created_at DESC
         LIMIT 50`
      ).all();

      return jsonResponse(
        {
          totalDownloads: totalRow?.total ?? 0,
          dailyActivity: dailyRows.results || [],
          recentEvents: recentRows.results || [],
          note: 'Counts initiated download requests, not guaranteed completed installs.',
        },
        200,
        env,
        origin
      );
    }

    return jsonResponse({error: 'Not found'}, 404, env, origin);
  },
};
