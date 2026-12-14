import Link from "next/link";
import type { Step } from "@/content/types";
import { home } from "@/content/home";
import { SectionHead } from "../head";
import { Arrow } from "../icons-ui";
import { Reveal } from "../reveal";

function Steps({ steps }: { steps: Step[] }) {
  return (
    <>
      {steps.map((s, i) => (
        <div className="st" key={s.title}>
          <div className="n">STEP 0{i + 1}</div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </div>
      ))}
    </>
  );
}

export function ProcessSection({
  eyebrow,
  title,
  text,
  steps,
  id,
  home: isHome = false,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  text?: string;
  steps: Step[];
  home?: boolean;
}) {
  return (
    <section id={isHome ? "process" : id} className="proc">
      <div className="wrap center">
        <SectionHead eyebrow={eyebrow} title={title} text={text} />
        {isHome ? (
          <>
            <Reveal className="steps">
              <Steps steps={steps} />
            </Reveal>
            <Reveal className="cta2">
              <span>Have a task you want off your plate?</span>
              <Link href="/contact" className="btn btn-p">
                Book a Free Strategy Call <Arrow />
              </Link>
            </Reveal>
          </>
        ) : (
          <div className="steps">
            <Steps steps={steps} />
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeProcess() {
  return (
    <ProcessSection
      home
      eyebrow="How we work"
      title="From Free Call to Working AI in Four Steps"
      text="Clear scope, fast builds and no black boxes. You see every workflow before it goes live."
      steps={home.steps}
    />
  );
}
