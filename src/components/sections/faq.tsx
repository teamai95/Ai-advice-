import Link from "next/link";
import type { Faq } from "@/content/types";
import { FaqArt } from "../art";
import { Arrow } from "../icons-ui";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

function FaqList({ items, id, className }: { items: Faq[]; id?: string; className?: string }) {
  return (
    <Accordion type="single" collapsible id={id} className={className}>
      {items.map((f, i) => (
        <AccordionItem value={`q${i}`} key={f.q}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>
            <p>{f.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FaqSection({
  items,
  home = false,
  title = "Common Questions",
  text = "Everything you need to know before working with Aii Advice.",
}: {
  items: Faq[];
  home?: boolean;
  title?: string;
  text?: string;
}) {
  return (
    <section id={home ? "faq" : undefined} className={home ? "fq" : "fq pgfq"}>
      <div className="wrap faqg">
        <div className="fl">
          <span className="eyebrow">FAQ</span>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <div className="faqimg">
            <FaqArt />
          </div>
          <Link href="/contact" className="btn btn-p">
            Book a Free Strategy Call <Arrow />
          </Link>
        </div>
        {home ? <FaqList items={items} id="fq" /> : <FaqList items={items} className="fqa" />}
      </div>
    </section>
  );
}
