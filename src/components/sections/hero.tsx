import Link from "next/link";
import { HeroArt } from "../art";
import { Arrow } from "../icons-ui";

export function Hero({
  eyebrow,
  title,
  text,
  cta = true,
  home = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  cta?: boolean;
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
                Book a Free Strategy Call <Arrow />
              </Link>
              <Link href="/services" className="btn btn-o">
                Explore Our Services
              </Link>
            </div>
            <div className="small">Typical response: within 1 business day</div>
          </>
        ) : null}
      </div>
      <i className="hnotch" />
    </section>
  );
}
