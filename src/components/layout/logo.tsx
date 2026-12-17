import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 58.02 58.02"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#F36E2E"
          d="M50.19,58.02H7.83C3.5,58.02,0,54.52,0,50.19V7.83C0,3.5,3.5,0,7.83,0h42.37c4.32,0,7.83,3.5,7.83,7.83v42.37C58.02,54.52,54.52,58.02,50.19,58.02z"
        />
        <polygon
          fill="#F4F4F5"
          points="14.57,23.63 26.54,36.18 50,12.43 27.12,29.71 21.71,23.63"
        />
        <polygon
          fill="#1F2937"
          points="25.91,37.03 21.36,41.59 14.02,41.59 22.28,33.23"
        />
        <polygon
          fill="#1F2937"
          points="39.33,41.59 31.99,41.59 27.31,36.9 31.03,33.19"
        />
      </svg>
      <span className="text-xl font-bold tracking-tight text-charcoal">
        SE <span className="text-orange-dark">GrowthX</span>
      </span>
    </Link>
  );
}
