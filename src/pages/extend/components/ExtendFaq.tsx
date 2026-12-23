import { Accordion, Reveal } from "@/shell/ui";
import type { ExtendFaqContent } from "../types";

/** Uses the same Accordion as the home page FAQ. */
export function ExtendFaq({ content }: { content: ExtendFaqContent }) {
  const items = content.items.map((f) => ({
    q: f.question,
    a: (
      <>
        <p>{f.answer}</p>
        {f.points && (
          <ul className="cond">
            {f.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
      </>
    ),
  }));

  return (
    <section className="section ext-section ext-faq" aria-labelledby="ext-faq-title">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 id="ext-faq-title" className="h1 ext-faq-title">{content.title}</h2>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
