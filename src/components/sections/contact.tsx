import Link from "next/link";
import { ContactArt } from "../art";
import { ContactForm } from "../contact-form";
import { Reveal } from "../reveal";
import { contactConfigs } from "@/content/contact";
import type { ContactKey } from "@/content/types";
import { site } from "@/lib/site";

export function ContactSection({
  config = "full",
  defaultService,
}: {
  config?: ContactKey;
  defaultService?: string;
}) {
  const c = contactConfigs[config];
  return (
    <section className="ct" id="contact">
      <ContactArt />
      <div className="wrap cgrid">
        <Reveal className="cl">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2>{c.title}</h2>
          <p className="lead">
            {c.intro.map((line, i) => (
              <span key={line}>
                {line}
                {i < c.intro.length - 1 ? <br /> : null}
              </span>
            ))}
          </p>
          <hr className="cdv" />
          {c.callLine ? <p className="c30">{c.callLine}</p> : null}
          <ul className="ticks">
            {c.checklist.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {c.actions ? (
            <div className="cact">
              {c.actions.map((a, i) => {
                const cls = i === 0 ? "btn btn-p" : "btn btn-w";
                return a.href.startsWith("#") ? (
                  <a key={a.label} href={a.href} className={cls}>
                    {a.label}
                  </a>
                ) : (
                  <Link key={a.label} href={a.href} className={cls}>
                    {a.label}
                  </Link>
                );
              })}
            </div>
          ) : null}
          {c.showDetails ? (
            <div className="ci">
              <a href={site.phoneHref}>
                <i>CALL US:</i>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`}>
                <i>EMAIL US:</i>
                {site.email}
              </a>
            </div>
          ) : null}
        </Reveal>
        <ContactForm form={c.form} defaultService={defaultService} />
      </div>
    </section>
  );
}
