"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, ShieldCheck, X } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
  defaultCity?: string;
}

export function ConsultationModal({
  isOpen,
  onClose,
  defaultProject = "",
  defaultCity = "Noida",
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(defaultCity);
  const [interest, setInterest] = useState("Residential");
  const [message, setMessage] = useState(
    defaultProject ? `Interested in ${defaultProject}. Please share brochure and availability.` : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ referenceId: string; message: string } | null>(null);

  useEffect(() => {
    setCity(defaultCity);
    if (defaultProject) {
      setMessage(
        `Interested in ${defaultProject}. Please share brochure and latest pricing.`
      );
    }
  }, [defaultCity, defaultProject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, city, interest, message }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error ?? "Unable to submit request. Please try again.");
      } else {
        setSuccess({
          referenceId: data.referenceId ?? "IXC-NEW",
          message: data.message ?? "Our advisor will reach out shortly.",
        });
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleResetAndClose() {
    setSuccess(null);
    setError(null);
    setFullName("");
    setEmail("");
    setPhone("");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-surface-border bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-surface-muted hover:text-navy-900"
          aria-label="Close consultation modal"
        >
          <X className="h-5 w-5" />
        </button>

        {success ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-navy-900">
              Consultation Scheduled
            </h3>
            <p className="mt-2 text-sm text-slate-600">{success.message}</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-surface-border bg-surface-muted px-4 py-2 text-xs font-semibold text-navy-900">
              Reference ID: <span className="text-brand-600">{success.referenceId}</span>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="pr-8">
              <span className="eyebrow">Zero-Pressure Advisory</span>
              <h3
                id="consultation-modal-title"
                className="mt-3 text-2xl font-bold text-navy-900"
              >
                Book a Free Expert Consultation
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Get unbiased comparisons, RERA verification reports, and exclusive developer inventory.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Arjun Sharma"
                  className="w-full rounded-xl border border-surface-border bg-surface-muted/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-surface-border bg-surface-muted/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-surface-border bg-surface-muted/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                    Preferred City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-surface-border bg-surface-muted/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white"
                  >
                    <option>Noida</option>
                    <option>Gurugram</option>
                    <option>Mumbai</option>
                    <option>Bengaluru</option>
                    <option>Pune</option>
                    <option>Hyderabad</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                    Property Type
                  </label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full rounded-xl border border-surface-border bg-surface-muted/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white"
                  >
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Plots</option>
                    <option>NRI Advisory</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                  Requirement Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share budget, BHK preference, or investment horizon..."
                  className="w-full resize-none rounded-xl border border-surface-border bg-surface-muted/60 px-4 py-2.5 text-sm text-navy-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
                />
              </div>

              {error ? (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  "Request Callback"
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                100% privacy protected. Zero spam calls guaranteed.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
