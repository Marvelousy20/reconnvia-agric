import Link from "next/link";
import { site } from "@/lib/config/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#204C38" />
      <path
        d="M20 8.4c5.6 4.4 8.4 9.2 8.4 13.4A8.4 8.4 0 0 1 20 30.2 8.4 8.4 0 0 1 11.6 21.8C11.6 17.6 14.4 12.8 20 8.4Z"
        fill="#C6E879"
      />
      <path d="M20 12.2v15.4" stroke="#204C38" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M8.2 27.4c3.4-2.6 7.2-3.4 11.8-2.2"
        stroke="#F7F6F0"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M31.8 27.4c-3.4-2.6-7.2-3.4-11.8-2.2"
        stroke="#C97948"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  href = "/",
  inverted = false,
}: {
  href?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2.5 ${inverted ? "text-canvas" : "text-ink"}`}
    >
      <LogoMark />
      <span className="display text-[1.15rem] tracking-tight">{site.name}</span>
    </Link>
  );
}
