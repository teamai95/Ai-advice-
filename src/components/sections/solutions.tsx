import { SolutionsArt } from "../art";
import { home } from "@/content/home";
import type { Solution } from "@/content/types";
import { SectionHead } from "../head";
import { Reveal } from "../reveal";

export function SolutionCard({ s }: { s: Solution }) {
  return (
    <>
      <div className="tg">
        {s.tags.map((t) => (
          <b key={t}>{t}</b>
        ))}
      </div>
      <h3>{s.title}</h3>
      <div className="kv">
        <i>INPUTS</i>
        <span>{s.inputs}</span>
      </div>
      <div className="kv">
        <i>APPROACH</i>
        <span>{s.approach}</span>
      </div>
      <div className="kv o">
        <i>OUTCOME</i>
        <span>
          <u>✦</u>
          <em>{s.outcome}</em>
        </span>
      </div>
    </>
  );
}

export function SolutionsGrid({
  eyebrow,
  title,
  text,
  items,
  animate = false,
  id,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  items: Solution[];
  animate?: boolean;
  id?: string;
}) {
  return (
    <section className="sol" id={id}>
      <SolutionsArt />
      <div className="wrap center">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />
        <div className="g3 grid" style={{ textAlign: "left" }}>
          {items.map((s, i) =>
            animate ? (
              <Reveal key={s.title} index={i} className="sc2">
                <SolutionCard s={s} />
              </Reveal>
            ) : (
              <div className="sc2" key={s.title}>
                <SolutionCard s={s} />
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function HomeSolutions() {
  return (
    <SolutionsGrid
      id="solutions"
      eyebrow="AI solutions"
      title="See What Smarter Operations Look Like"
      text="Practical AI systems built around the work your team repeats every day."
      items={home.solutions}
      animate
    />
  );
}
