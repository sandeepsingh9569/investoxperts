"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";
import { ConsultationModal } from "@/components/ui/ConsultationModal";

interface ProjectEnquiryButtonProps {
  projectTitle: string;
  city: string;
}

export function ProjectEnquiryButton({ projectTitle, city }: ProjectEnquiryButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
      >
        <MessageSquareText className="h-4 w-4" />
        Request Brochure &amp; Site Visit
      </button>
      <ConsultationModal
        isOpen={open}
        onClose={() => setOpen(false)}
        defaultProject={projectTitle}
        defaultCity={city}
      />
    </>
  );
}
