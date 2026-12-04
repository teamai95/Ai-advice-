import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import Content from "@/content/legal/privacy.mdx";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <Content />
    </LegalPage>
  );
}
