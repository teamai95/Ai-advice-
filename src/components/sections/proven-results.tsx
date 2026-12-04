"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { home } from "@/content/home";
import { Arrow } from "../icons-ui";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * "Proven Results": a scroll-pinned card stack (sticky pin driven by scroll progress).
 * Below 900px, or with reduced motion, it falls back to a flat list ("flat" class).
 * `children` is the reviews block rendered below the pinned stage.
 */
export function ProvenResults({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pr = sectionRef.current!;
    const pw = wrapRef.current!;
    const inn = innerRef.current!;
    const phd = headRef.current!;
    const stg = stageRef.current!;
    const cbt = btnRef.current!;
    const reviews = document.getElementById("reviews");
    const cds = Array.from(stg.children) as HTMLElement[];
    let flat = false;
    let sc = 1;
    let sS = 0;
    let ticking = false;

    const fit = () => {
      flat = window.matchMedia("(max-width:899px),(prefers-reduced-motion:reduce)").matches;
      pr.classList.toggle("flat", flat);
      stg.style.transform = "";
      stg.style.marginBottom = "";
      if (flat) {
        if (reviews) reviews.style.marginTop = "";
        return;
      }
      const vh = window.innerHeight;
      const sh = stg.offsetHeight;
      const hh = phd.offsetHeight + parseFloat(getComputedStyle(phd).marginBottom);
      const bh = cbt.offsetHeight || 53;
      sc = Math.max(0.5, Math.min(1, (vh - 149 - bh) / sh, (vh - 101 - hh) / sh));
      sS = hh - 7;
      const gp = vh - (71 + sh * sc + 48 + bh);
      if (reviews) reviews.style.marginTop = (gp > 43 ? -(gp - 43) : 0) + "px";
      stg.style.transform = `scale(${sc})`;
      stg.style.marginBottom = sh * (sc - 1) + "px";
    };

    const update = () => {
      ticking = false;
      if (flat) return;
      const vh = window.innerHeight;
      const total = pw.offsetHeight - vh;
      const p = clamp(-pw.getBoundingClientRect().top / total);
      inn.style.transform = `translateY(${-sS * ease(clamp(p / 0.3))}px)`;
      phd.style.opacity = String(1 - clamp(p / 0.18));
      const a2 = ease(clamp((p - 0.08) / 0.22));
      const a3 = ease(clamp((p - 0.38) / 0.22));
      const af = ease(clamp((p - 0.66) / 0.14));
      if (cds[1]) cds[1].style.transform = `translate3d(0,${(1 - a2) * (vh + 150) - 48 * a3}px,0)`;
      if (cds[2])
        cds[2].style.transform = `translate3d(0,${(1 - a3) * (vh + 150) + 78 * (1 - af)}px,0)`;
      const b = ease(clamp((p - 0.74) / 0.14));
      cbt.style.opacity = String(b);
      cbt.style.transform = `translateY(${(1 - b) * 24}px)`;
      cbt.style.pointerEvents = b > 0.5 ? "auto" : "none";
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => {
      fit();
      update();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    fit();
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      stg.style.transform = "";
      stg.style.marginBottom = "";
      inn.style.transform = "";
      if (reviews) reviews.style.marginTop = "";
    };
  }, []);

  return (
    <section id="cases" className="proof" ref={sectionRef}>
      <div className="pwrap" id="pwrap" ref={wrapRef}>
        <div className="pin">
          <div className="inner" id="inner" ref={innerRef}>
            <div className="center phd" id="phd" ref={headRef}>
              <span className="eyebrow">Proof &amp; results</span>
              <h2>Proven Results</h2>
              <p className="lead">
                Real outcomes from real projects. We measure success in hours saved and revenue won.
              </p>
            </div>
            <div className="cstage" id="cs" ref={stageRef}>
              {home.cases.map((c, i) => (
                <article
                  className="cc"
                  key={c.title}
                  style={{ "--i": i, "--bg": c.bg, "--pn": c.panel } as CSSProperties}
                >
                  <div className="ctp">
                    <span className="no">0{i + 1}</span>
                    <div className="tg2">
                      <b>Case study</b>
                      <b>{c.tag}</b>
                    </div>
                  </div>
                  <div className="ch">
                    <h3>{c.title}</h3>
                    {/* SWAP: replace this placeholder with the client's logo */}
                    <div className="lg">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M3 3h18v6H9v12H3z" />
                      </svg>
                      {c.client}
                    </div>
                  </div>
                  <div className="pn">
                    <svg viewBox="0 0 66 92" fill="none" aria-hidden="true">
                      <defs>
                        <linearGradient id={`ag${i}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset=".15" stopColor="#000" />
                          <stop offset="1" stopColor="#000" stopOpacity=".05" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M33 86V10M6 36 33 8l27 28"
                        stroke={`url(#ag${i})`}
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className={i ? "nm" : "nm stk"}>
                      <b>{c.metric}</b>
                      <span>{c.metricLabel}</span>
                    </div>
                    <p>{c.summary}</p>
                  </div>
                  <div className="tx">
                    <div className="bl">
                      <i>PROBLEM</i>
                      <p>{c.problem}</p>
                    </div>
                    <div className="bl">
                      <i>APPROACH</i>
                      <p>{c.approach}</p>
                    </div>
                    <div className="bl">
                      <i>OUTCOME</i>
                      <p>{c.outcome}</p>
                    </div>
                    {/* Hidden until full case studies exist */}
                    <Link
                      href="/contact"
                      className="rf"
                      style={{ visibility: "hidden" }}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      Read Full Case <Arrow size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="cbtn" id="cbtn" ref={btnRef} style={{ visibility: "hidden" }}>
              <Link href="/contact" className="btn" tabIndex={-1} aria-hidden="true">
                View all case studies <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
      {children}
    </section>
  );
}
