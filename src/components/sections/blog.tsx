"use client";

import { home } from "@/content/home";
import { Chevron } from "../icons-ui";
import { Arrow } from "../icons-ui";
import { useCarousel } from "../use-carousel";

export function Blog() {
  const { ref, prev, next } = useCarousel(16);
  return (
    <section className="blg" id="blog">
      <div className="wrap">
        <div className="bh">
          <div>
            <span className="eyebrow">From our blog</span>
            <h2 style={{ margin: 0 }}>Articles &amp; Insights</h2>
          </div>
          {/* TODO: point at the blog index once it exists */}
          <a href="#" className="btn btn-o">
            All articles
          </a>
        </div>
        <div className="bcar" id="bl" ref={ref}>
          {home.posts.map((b, i) => (
            <article className="bc" key={b.title}>
              {/* SWAP: replace each .bi background + svg with a real article image */}
              <a href={b.slug} className="bi" style={{ background: b.gradient }}>
                <svg viewBox="0 0 330 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <g transform={`rotate(${i * 35} 165 180)`}>
                    <rect
                      x="30"
                      y="40"
                      width="170"
                      height="170"
                      rx="46"
                      fill="rgba(255,255,255,.2)"
                    />
                    <rect
                      x="150"
                      y="140"
                      width="170"
                      height="170"
                      rx="46"
                      fill="rgba(255,255,255,.14)"
                    />
                    <circle cx="90" cy="270" r="64" fill="rgba(0,0,60,.22)" />
                  </g>
                </svg>
                <b className="pill2">{b.tag}</b>
              </a>
              <h3>{b.title}</h3>
              {b.excerpt ? <p>{b.excerpt}</p> : null}
              <a href={b.slug} className="rm">
                Read more <Arrow size={16} />
              </a>
            </article>
          ))}
        </div>
        <div className="arrows barr">
          <button id="bpv" type="button" aria-label="Previous articles" onClick={prev}>
            <Chevron dir="l" />
          </button>
          <button id="bnx" type="button" aria-label="Next articles" onClick={next}>
            <Chevron dir="r" />
          </button>
        </div>
      </div>
    </section>
  );
}
