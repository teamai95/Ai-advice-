import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import Content from "@/content/legal/cookies.mdx";

export const metadata: Metadata = {
  title: "Cookie Policy",
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <LegalPage title="Cookie Policy">
      <Content />
    </LegalPage>
  );
}
