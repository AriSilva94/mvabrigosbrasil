"use client";

import Script from "next/script";

declare global {
  interface Window {
    NatalTheme?: { init: (options?: object) => void; destroy: () => void };
  }
}

export function NatalTheme() {
  return (
    <Script
      src="/natal-theme.js"
      strategy="afterInteractive"
      onReady={() => window.NatalTheme?.init({ cursor: true, trail: true })}
    />
  );
}
