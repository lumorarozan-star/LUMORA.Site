export function PrivacySection() {
  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="bg-[#0B0E14]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="privacy-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#F5F2EB] sm:text-4xl text-balance"
            >
              Privacy &amp; Transparency
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A2A9B8]">
              Clear information about what this download website does and what you can expect when
              downloading the LUMORA Android package.
            </p>
          </div>

          <div className="space-y-7 text-sm leading-relaxed text-[#A2A9B8] lg:col-span-7">
            <div className="border-t border-white/[0.08] pt-6 lg:border-t-0 lg:pt-0">
              <h3 className="text-[15px] font-semibold text-[#F5F2EB]">
                Purpose of this website
              </h3>
              <p className="mt-2">
                LUMORA SITE is the official web page dedicated to introducing the LUMORA Android
                application and providing direct access to its published release APK file. Visitors
                are not required to create an account or sign in to download the app.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <h3 className="text-[15px] font-semibold text-[#F5F2EB]">
                Download delivery and technical requests
              </h3>
              <p className="mt-2">
                When you open this page, your browser checks the public release metadata to verify
                the current Android APK version, file size, release date, and direct file link.
                When you tap Download APK, the package is delivered directly from release hosting.
                Standard server logs operated by hosting infrastructure (such as IP address or
                browser headers) are governed by those hosting providers.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <h3 className="text-[15px] font-semibold text-[#F5F2EB]">
                Android application data practices
              </h3>
              <p className="mt-2">
                This website distributes the LUMORA Android APK and does not publish a blanket
                zero-data-collection claim for the application itself. Data practices inside the
                Android app depend on the specific build you install and any services enabled in
                that release; please review the permissions requested by Android during
                installation.
              </p>
            </div>

            <div className="border-t border-white/[0.08] pt-6">
              <h3 className="text-[15px] font-semibold text-[#F5F2EB]">
                Aggregate analytics note
              </h3>
              <p className="mt-2">
                This website does not display public download counters, ads, or third-party social
                trackers. If the developer connects an optional private analytics endpoint in the
                future, it records only basic aggregate download requests (timestamp, app version,
                and coarse device type) and is never publicly accessible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
