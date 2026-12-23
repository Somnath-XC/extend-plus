import { Icon, Reveal } from "@/shell/ui";
import type { ExtendIntroContent } from "../types";

/** One panel introducing the plan: heading + lead, three pillars, and the key facts as chips. */
export function ExtendIntro({ content }: { content: ExtendIntroContent }) {
  return (
    <section className="section ext-section" aria-labelledby="ext-intro-title">
      <div className="container">
        <Reveal className="ext-intro-panel">
          <div className="ext-intro-head">
            <div>
              <span className="eyebrow">{content.eyebrow}</span>
              <h2 id="ext-intro-title" className="h1">{content.title}</h2>
            </div>
            <p className="ext-intro-lead">{content.lead}</p>
          </div>

          <div className="ext-pillars" role="list">
            {content.pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.08 + i * 0.08} className="ext-pillar" role="listitem">
                <span className="ext-pillar-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <span className="ext-pillar-i"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="ext-glance">
            <span className="ext-glance-t">{content.factsTitle}</span>
            <ul>
              {content.facts.map((f) => (
                <li key={f.text}><Icon name={f.icon} /> {f.text}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
