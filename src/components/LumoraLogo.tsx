import {useState} from 'react';
import appIconUrl from '../assets/images/lumora_app_icon_1798792980960.jpg';

interface LumoraLogoProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function LumoraLogo({size = 'sm', className = ''}: LumoraLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const wrapperClass =
    size === 'lg'
      ? 'h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-[26px] sm:rounded-[30px]'
      : 'h-8 w-8 rounded-[9px]';

  if (imgFailed) {
    return (
      <div
        className={`${wrapperClass} ${className} flex items-center justify-center bg-[#0D111A] border border-[#D4B272]/25 shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-[68%] h-[68%]">
          <path
            d="M32 18.5C28.2 15.2 21.8 14.3 15 15.2V45.4C21.8 44.5 28.2 45.4 32 48.7C35.8 45.4 42.2 44.5 49 45.4V15.2C42.2 14.3 35.8 15.2 32 18.5Z"
            stroke="#D4B272"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M32 18.5V48.7" stroke="#D4B272" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${wrapperClass} ${className} overflow-hidden bg-[#0B0E17] border border-[#D4B272]/20 shrink-0 ${
        size === 'lg' ? 'shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]' : ''
      }`}
    >
      <img
        src={appIconUrl}
        alt="LUMORA app icon"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
