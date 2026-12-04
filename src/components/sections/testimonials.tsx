"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { home } from "@/content/home";
import { cn } from "@/lib/utils";

const subscribe = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
const perView = () => (window.innerWidth < 800 ? 1 : 2);

export function Testimonials() {
  const items = home.testimonials;
  const pv = useSyncExternalStore(subscribe, perView, () => 2);
  const positions = Math.max(1, items.length - pv + 1);
  const [raw, setRaw] = useState(0);
  const idx = Math.min(raw, positions - 1);

  // Autoplay. Restarts whenever the slide changes (e.g. after a manual click).
  useEffect(() => {
    const t = setInterval(() => setRaw(idx + 1 >= positions ? 0 : idx + 1), 6000);
    return () => clearInterval(t);
  }, [idx, positions]);

  return (
    <>
      <div className="tw2">
        <button
          className="nv pv"
          id="tp"
          type="button"
          aria-label="Previous testimonials"
          onClick={() => setRaw(Math.max(idx - 1, 0))}
        >
          ‹
        </button>
        <div className="tview">
          <div
            className="ttrack"
            id="tw"
            style={{ transform: `translateX(${-idx * (100 / pv)}%)` }}
          >
            {items.map((t) => (
              <div className="tc" key={t.quote} style={{ flex: `0 0 ${100 / pv}%` }}>
                <q>“{t.quote}”</q>
                <div className="who">
                  {/* SWAP: replace the initial with a real avatar */}
                  <div className="av">{t.name[0]}</div>
                  <div>
                    <b>{t.name}</b>
                    <br />
                    <span className="small">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          className="nv nx"
          id="tn"
          type="button"
          aria-label="Next testimonials"
          onClick={() => setRaw(idx + 1 >= positions ? 0 : idx + 1)}
        >
          ›
        </button>
      </div>
      <div className="dots" id="dots">
        {Array.from({ length: positions }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Testimonial ${i + 1}`}
            className={cn(i === idx && "on")}
            onClick={() => setRaw(i)}
          />
        ))}
      </div>
    </>
  );
}
