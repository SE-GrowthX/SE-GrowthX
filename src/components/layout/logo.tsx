import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

// The logo files come from assets/logo. "on-light" is a dark-text copy of
// logo-light.svg for white backgrounds. "on-dark" is the original file.
const LOGO_FILES = {
  "on-light": "/brand/logo-on-light.png",
  "on-dark": "/brand/logo-light.png",
} as const;

export function Logo({
  variant = "on-light",
  className = "",
}: {
  variant?: keyof typeof LOGO_FILES;
  className?: string;
}) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src={LOGO_FILES[variant]}
        alt={`${siteConfig.name} home`}
        width={213}
        height={72}
        unoptimized
        priority
        className="h-16 w-auto"
      />
    </Link>
  );
}
