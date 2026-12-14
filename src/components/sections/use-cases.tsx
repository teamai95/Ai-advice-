import type { PlainCard } from "@/content/types";
import { SolutionsArt } from "../art";
import { SectionHead } from "../head";
import { Reveal } from "../reveal";

/** Simple title + description cards on the blue "solutions" band. */
export function UseCases({
  id,
  eyebrow,
  title,
  text,
  items,
  animate = false,
  cols = 3,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  text?: string;
  items: PlainCard[];
  animate?: boolean;
  cols?: 3 | 4;
}) {
  return (
    <section className="sol" id={id}>
      <SolutionsArt />
      <div className="wrap center">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />
        <div className={cols === 4 ? "g4 grid" : "g3 grid"} style={{ textAlign: "left" }}>
          {items.map((c, i) =>
            animate ? (
              <Reveal key={c.title} index={i} className="sc2">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ) : (
              <div className="sc2" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
