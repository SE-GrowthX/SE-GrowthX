"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { siteConfig } from "@/lib/site-config";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="fixed inset-y-0 right-0 z-10 flex w-full max-w-sm flex-col bg-white shadow-xl"
      >
        <div className="flex h-16 items-center justify-between border-b px-4">
          <Logo />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav
          className="flex h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto p-4"
          aria-label="Mobile"
        >
          {siteConfig.nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-gray-100 ${
                  active ? "bg-orange/5 text-orange-dark" : "text-gray-700"
                }`}
                onClick={onClose}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="mt-4 border-t pt-4">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center rounded-lg bg-orange-dark px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-hover"
              onClick={onClose}
            >
              Book a free strategy call
            </Link>
          </div>
          <div className="mt-auto pt-8 text-sm text-gray-500">
            <p>{siteConfig.email}</p>
            <p className="mt-1">{siteConfig.location}</p>
          </div>
        </nav>
      </div>
    </div>
  );
}
