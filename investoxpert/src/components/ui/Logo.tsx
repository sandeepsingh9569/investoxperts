import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "dark" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg"
      aria-label="InvestoXpert Home"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isLight
            ? "bg-brand-500 text-white shadow-sm shadow-brand-500/30"
            : "bg-navy-900 text-white"
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 20V9.5L10.5 4.5L17 9.5V20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 20V13.5L20 10V20"
            stroke="#E0B462"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 20V15.5H12.5V20"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-navy-900"
          }`}
        >
          Investo<span className={isLight ? "text-gold-400" : "text-brand-500"}>Xpert</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] ${
            isLight ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Real Estate Advisory
        </span>
      </span>
    </Link>
  );
}
