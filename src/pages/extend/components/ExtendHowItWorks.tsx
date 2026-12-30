import { Icon, Reveal } from "@/shell/ui";
import type { ExtendHowItWorksContent } from "../types";
import { SectionHead } from "./SectionHead";

export function ExtendHowItWorks({ content }: { content: ExtendHowItWorksContent }) {
  return (
    <section className="section ext-section" aria-labelledby="ext-how-title">
      <div className="container">
        <SectionHead heading={content} id="ext-how-title" />
        <div className="ext-steps" role="list">
          {content.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="card card-pad ext-step" role="listitem">
              <span className="ext-step-n">{i + 1}</span>
              <span className="ext-step-i"><Icon name={s.icon} /></span>
              <h3 className="h3">{s.title}</h3>
              <p className="muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
