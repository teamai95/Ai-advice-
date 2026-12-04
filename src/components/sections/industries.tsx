"use client";

import Link from "next/link";
import { home } from "@/content/home";
import { SectionHead } from "../head";
import { ArrowThin } from "../icons-ui";
import { useCarousel } from "../use-carousel";

export function Industries() {
  const { ref, prev, next } = useCarousel(18);
  return (
    <section className="ind" id="industries">
      <div className="wrap center">
        <SectionHead
          eyebrow="Industries"
          title="AI Built Around How Your Industry Works"
          text="We shape every agent and workflow around your customers, your sales cycle and your tools."
        />
        <div className="icar" id="ind" ref={ref}>
          {home.industries.map((s) => (
            // SWAP: replace each .ph gradient with a real photo via backgroundImage.
            <Link href="/contact" className="ic" key={s.title}>
              <div className="ph" style={{ background: s.gradient }} />
              <svg className="sil" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="38" r="16" />
                <path d="M18 100c0-22 14-36 32-36s32 14 32 36z" />
              </svg>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Link>
          ))}
        </div>
        <div className="ifoot">
          <em>* Every solution is tailored to your market, customers and compliance needs.</em>
          <div className="arrows">
            <button id="ipv" type="button" aria-label="Previous" onClick={prev}>
              <ArrowThin dir="l" />
            </button>
            <button id="inx" type="button" aria-label="Next" onClick={next}>
              <ArrowThin dir="r" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
