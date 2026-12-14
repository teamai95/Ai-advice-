import Link from "next/link";
import { HeroArt } from "../art";
import { Arrow } from "../icons-ui";
import type { HeroCtas } from "@/content/types";

export function Hero({
  eyebrow,
  title,
  text,
  cta = true,
  ctas,
  home = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  cta?: boolean;
  ctas?: HeroCtas;
  home?: boolean;
}) {
  return (
    <section className={home ? "hero" : "hero pgh"}>
      <HeroArt />
      <div className="wrap">
        <span className="pill">{eyebrow}</span>
        <h1>{title}</h1>
        {text ? <p>{text}</p> : null}
        {cta ? (
          <>
            <div className="cta">
              <Link href="/contact" className="btn btn-p">
                {ctas?.primary ?? "Book a Free Strategy Call"} <Arrow />
              </Link>
              {ctas ? (
                ctas.secondary.href.includes("#") && !ctas.secondary.href.startsWith("/") ? (
                  <a href={ctas.secondary.href} className="btn btn-o">
                    {ctas.secondary.label}
                  </a>
                ) : (
                  <Link href={ctas.secondary.href} className="btn btn-o">
                    {ctas.secondary.label}
                  </Link>
                )
              ) : (
                <Link href="/services" className="btn btn-o">
                  Explore Our Services
                </Link>
              )}
            </div>
            <div className="small">Typical response: within 1 business day</div>
          </>
        ) : null}
      </div>
      <i className="hnotch" />
    </section>
  );
}
