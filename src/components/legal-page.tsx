import type { ReactNode } from "react";
import { Hero } from "./sections/hero";

/** SWAP: legal copy is generic template text; have it reviewed before launch. */
export const LEGAL_UPDATED = "1 December 2026";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="page">
      <Hero eyebrow="Legal" title={title} cta={false} />
      <section className="svcs pgs">
        <div className="wrap">
          <div className="pbox one">
            <div className="prose" style={{ margin: 0, maxWidth: "none" }}>
              <p className="upd">Last updated: {LEGAL_UPDATED}</p>
              {children}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
