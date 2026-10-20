import Link from "next/link";

// components/Logo.tsx
export default function Logo({ size = 25 }: { size?: number }) {
  return (
    <Link href="/" className="logo" style={{ ["--logo-size" as string]: `${size}px` }}>
      <svg
        className="logo-icon"
        viewBox="0 0 88 72"
        aria-hidden="true"
      >
        <path d="M8 20 Q44 13 80 20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <circle cx="8" cy="20" r="6" fill="currentColor" />
        <circle cx="80" cy="20" r="6" fill="currentColor" />
        <path
          fill="var(--brand)"
          fillRule="evenodd"
          d="M44 66 C36 56 32 44 32 24 A12 12 0 0 1 56 24 C56 44 52 56 44 66 Z M44 19.5 a4.5 4.5 0 1 0 0 9 a4.5 4.5 0 1 0 0 -9 Z"
        />
      </svg>
      <span className="logo-name">
        Trace
        <i className="logo-dot" />
      </span>
    </Link>
  );
}