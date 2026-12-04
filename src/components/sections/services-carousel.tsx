"use client";

import Link from "next/link";
import { home } from "@/content/home";
import { SectionHead } from "../head";
import { ArrowThin } from "../icons-ui";
import { useCarousel } from "../use-carousel";
import { GoArrow, ServiceIcon } from "./service-cards";

export function ServicesCarousel() {
  const { ref, prev, next } = useCarousel(20);
  return (
    <section id="services" className="svcs">
      <div className="wrap center">
        <SectionHead
          eyebrow="What we do"
          title="AI That Does the Work, Not Just the Talking"
          text="From your first lead to your last report, we connect AI to the tools you already use and put it to work."
        />
      </div>
      <div className="wrap">
        <div className="car" id="svc" ref={ref}>
          {home.services.map((s) => (
            <Link href={s.href} className="sc" key={s.href}>
              <ServiceIcon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <GoArrow />
            </Link>
          ))}
        </div>
        <div className="arrows">
          <button id="pv" type="button" aria-label="Previous" onClick={prev}>
            <ArrowThin dir="l" />
          </button>
          <button id="nx" type="button" aria-label="Next" onClick={next}>
            <ArrowThin dir="r" />
          </button>
        </div>
      </div>
    </section>
  );
}
