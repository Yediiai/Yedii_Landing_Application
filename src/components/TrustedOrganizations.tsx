import React from "react";

function PixelZeroIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5 text-zinc-300"
      aria-hidden="true"
    >
      <rect x="9" y="3" width="6" height="3" />
      <rect x="6" y="6" width="3" height="12" />
      <rect x="15" y="6" width="3" height="12" />
      <rect x="9" y="18" width="6" height="3" />
    </svg>
  );
}

function PixelCrossIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5 text-zinc-300"
      aria-hidden="true"
    >
      <rect x="5" y="5" width="3" height="3" />
      <rect x="16" y="5" width="3" height="3" />
      <rect x="8" y="8" width="3" height="3" />
      <rect x="13" y="8" width="3" height="3" />
      <rect x="10.5" y="10.5" width="3" height="3" />
      <rect x="8" y="13" width="3" height="3" />
      <rect x="13" y="13" width="3" height="3" />
      <rect x="5" y="16" width="3" height="3" />
      <rect x="16" y="16" width="3" height="3" />
    </svg>
  );
}

export function TrustedOrganizations() {
  return (
    <section className="py-8 md:py-12 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] font-sans leading-[1.15] max-w-md">
              From growing startups to established businesses, we&apos;re here to make support better.
            </h2>
          </div>

          {/* Right 3x3 Organization Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 border border-[#E4E5E8] bg-white rounded-2xl overflow-hidden shadow-xs">
              {/* Row 1 */}
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-r border-b border-[#E4E5E8]">
                <PixelZeroIcon />
              </div>
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-r border-b border-[#E4E5E8]">
                <div className="flex items-center gap-2 text-[#4B5563]">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.6" />
                  </svg>
                  <span className="text-base sm:text-lg font-medium tracking-tight">
                    Athelas
                  </span>
                </div>
              </div>
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-b border-[#E4E5E8]">
                <PixelCrossIcon />
              </div>

              {/* Row 2 */}
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-r border-b border-[#E4E5E8]">
                <div className="flex items-center gap-1.5 text-[#4B5563]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13V2Z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-bold tracking-[0.06em] uppercase">
                    BOOMCLOUD
                  </span>
                </div>
              </div>
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-r border-b border-[#E4E5E8]">
                <PixelCrossIcon />
              </div>
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-b border-[#E4E5E8]">
                <div className="flex items-center gap-2 text-[#4B5563]">
                  <svg viewBox="0 0 32 18" fill="none" className="w-6 h-4 shrink-0" aria-hidden="true">
                    <path
                      d="M9.5 14C6.46 14 4 11.76 4 9C4 6.24 6.46 4 9.5 4C12.3 4 14.3 6.2 16 9C17.7 11.8 19.7 14 22.5 14C25.54 14 28 11.76 28 9C28 6.24 25.54 4 22.5 4C19.7 4 17.7 6.2 16 9C14.3 11.8 12.3 14 9.5 14Z"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-base sm:text-lg font-normal tracking-tight">
                    onfleet
                  </span>
                </div>
              </div>

              {/* Row 3 */}
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-r border-[#E4E5E8]">
                <PixelZeroIcon />
              </div>
              <div className="h-24 sm:h-28 flex items-center justify-center p-4 border-r border-[#E4E5E8]">
                <div className="flex items-center gap-1.5 text-[#4B5563]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0" aria-hidden="true">
                    <path d="M12 2.5a9.5 9.5 0 1 0 6.72 16.22l-1.9-1.9A6.8 6.8 0 1 1 18.8 12h-2.6l-2.7-2.7-3 3V15h3v-1.8l1.2-1.2 1.8 1.8h4.9A9.5 9.5 0 0 0 12 2.5Z" />
                  </svg>
                  <span className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase">
                    BUILDZOOM
                  </span>
                </div>
              </div>
              <div className="h-24 sm:h-28 flex items-center justify-center p-4">
                <PixelCrossIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
