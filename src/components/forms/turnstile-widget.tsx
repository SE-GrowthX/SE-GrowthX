"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

interface TurnstileApi {
  render: (container: HTMLElement, options: { sitekey: string }) => string;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js";

function renderWidget(container: HTMLDivElement | null, siteKey: string) {
  if (!container || !window.turnstile) return;
  container.replaceChildren();
  window.turnstile.render(container, { sitekey: siteKey });
}

export function TurnstileWidget({ siteKey, resetKey }: { siteKey: string; resetKey: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    renderWidget(containerRef.current, siteKey);
  }, [siteKey, resetKey]);

  if (!siteKey) return null;

  return (
    <>
      <Script
        src={SCRIPT_URL}
        strategy="afterInteractive"
        onReady={() => renderWidget(containerRef.current, siteKey)}
      />
      <div ref={containerRef} />
    </>
  );
}
