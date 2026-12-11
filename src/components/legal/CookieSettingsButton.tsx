"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("yedii:open_cookie_settings"));
        }
      }}
      className="hover:text-white transition-colors cursor-pointer"
    >
      Cookie Settings
    </button>
  );
}
