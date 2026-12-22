import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface-muted px-4 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <Compass className="h-7 w-7" />
      </div>
      <h1 className="mt-6 text-3xl font-bold text-navy-900 sm:text-4xl">
        Property or Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The listing you requested may have moved or sold out. Explore our latest
        RERA-verified projects on the InvestoXpert homepage.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Homepage
      </Link>
    </main>
  );
}
