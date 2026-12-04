import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute strategy call or send Aii Advice a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="home" className="contact-only">
      <ContactSection />
    </main>
  );
}
