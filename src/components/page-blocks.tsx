import type { Block } from "@/content/types";
import { SectionHead } from "./head";
import { Arrow } from "./icons-ui";
import { Hero } from "./sections/hero";
import { ContactSection } from "./sections/contact";
import { FaqSection } from "./sections/faq";
import { ProcessSection } from "./sections/process";
import { CardShell, GoArrow, ServiceIcon } from "./sections/service-cards";
import { SolutionsGrid } from "./sections/solutions";
import { UseCases } from "./sections/use-cases";
import { StackBar } from "./sections/stack-bar";

const ICONS = ["a", "w", "s", "p", "t", "d"];

/** Renders a page's typed block list (see src/content/pages.ts). */
export function PageBlocks({
  blocks,
  defaultService,
}: {
  blocks: Block[];
  defaultService?: string;
}) {
  return (
    <>
      {blocks.map((b, n) => {
        switch (b.k) {
          case "hero":
            return (
              <Hero
                key={n}
                eyebrow={b.eyebrow}
                title={b.title}
                text={b.text}
                cta={b.cta}
                ctas={b.ctas}
              />
            );
          case "cards":
            return (
              <section className="svcs pgs" key={n} id={b.id}>
                <div className="wrap center">
                  <SectionHead eyebrow={b.eyebrow} title={b.title} text={b.text} />
                </div>
                <div className="wrap">
                  <div className="car wr">
                    {b.items.map((c, i) => (
                      <CardShell href={c.href} key={c.title}>
                        <ServiceIcon name={ICONS[i % ICONS.length]} />
                        <h3>{c.title}</h3>
                        {c.bestFor ? <p className="best">Best for: {c.bestFor}</p> : null}
                        <p>{c.text}</p>
                        {c.bullets ? (
                          <ul className="bl3">
                            {c.bullets.map((x) => (
                              <li key={x}>{x}</li>
                            ))}
                          </ul>
                        ) : null}
                        {c.href ? (
                          c.cta ? (
                            <span className="cta-l">
                              {c.cta} <Arrow size={16} />
                            </span>
                          ) : (
                            <GoArrow />
                          )
                        ) : null}
                      </CardShell>
                    ))}
                  </div>
                </div>
              </section>
            );
          case "usecases":
            return (
              <UseCases
                key={n}
                id={b.id}
                eyebrow={b.eyebrow}
                title={b.title}
                text={b.text}
                items={b.items}
              />
            );
          case "box": {
            const single = b.lead.length === 1;
            return (
              <section className="svcs pgs" key={n}>
                <div className="wrap">
                  <div className="pbox">
                    <div>
                      {b.eyebrow ? <span className="eyebrow">{b.eyebrow}</span> : null}
                      <h2>{b.title}</h2>
                      {b.lead.map((p, i) => (
                        <p
                          className="lead"
                          key={i}
                          style={{
                            margin:
                              i < b.lead.length - 1
                                ? "0 0 14px"
                                : b.items && single
                                  ? "0 0 12px"
                                  : "0",
                          }}
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                    <div>
                      {b.std ? (
                        <div className="std">
                          <h3>{b.std.title}</h3>
                          <ul className="tk2">
                            {b.std.items.map((t) => (
                              <li key={t}>{t}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                      {b.items ? (
                        <ul className="tk2">
                          {b.items.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      ) : null}
                      {b.body?.map((p, i) => (
                        <p
                          key={i}
                          style={{
                            margin: i < (b.body?.length ?? 0) - 1 ? "0 0 14px" : "0",
                            color: "#3b3748",
                          }}
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          }
          case "process":
            return (
              <ProcessSection
                key={n}
                id={b.id}
                eyebrow={b.eyebrow}
                title={b.title}
                text={b.text}
                steps={b.steps}
              />
            );
          case "solutions":
            return (
              <SolutionsGrid
                key={n}
                eyebrow={b.eyebrow}
                title={b.title}
                text={b.text}
                items={b.items}
              />
            );
          case "compare":
            return (
              <section className="svcs pgs" key={n} id={b.id}>
                <div className="wrap center">
                  <SectionHead eyebrow={b.eyebrow} title={b.title} />
                  <div className="cmpw">
                    <table className="cmp">
                      <thead>
                        <tr>
                          <th />
                          {b.head.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.rows.map((r) => (
                          <tr key={r[0]}>
                            <th>{r[0]}</th>
                            {r.slice(1).map((c, i) => (
                              <td key={i}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            );
          case "stack":
            return (
              <div className="wrap pgstk" key={n}>
                <StackBar />
              </div>
            );
          case "contact":
            return <ContactSection key={n} config={b.config} defaultService={defaultService} />;
          case "faq":
            return <FaqSection key={n} items={b.items} title={b.title} text={b.text} />;
        }
      })}
    </>
  );
}
