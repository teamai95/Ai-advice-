"use client";

import { CalendarDays } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import { site } from "@/lib/site";

/** Calendly embed inside a shadcn Dialog. Renders nothing until NEXT_PUBLIC_CALENDLY_URL is set. */
export function CalendlyDialog() {
  if (!site.calendlyUrl) return null;
  const src = `${site.calendlyUrl}${site.calendlyUrl.includes("?") ? "&" : "?"}hide_gdpr_banner=1&primary_color=4f308a`;
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="text-brand mt-3 inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
        >
          <CalendarDays size={16} aria-hidden="true" /> Prefer to pick a time now? Book on Calendly
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="sr-only">Book a free strategy call</DialogTitle>
        <DialogDescription className="sr-only">Choose a time that suits you.</DialogDescription>
        <iframe
          title="Calendly booking"
          src={src}
          loading="lazy"
          className="h-[min(720px,85vh)] w-full border-0"
        />
      </DialogContent>
    </Dialog>
  );
}
