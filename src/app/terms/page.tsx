import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import Content from "@/content/legal/terms.mdx";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions">
      <Content />
    </LegalPage>
  );
}
