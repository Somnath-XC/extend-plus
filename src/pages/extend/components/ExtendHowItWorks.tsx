import { Icon, Reveal } from "@/shell/ui";
import type { ExtendHowItWorksContent } from "../types";
import { SectionHead } from "./SectionHead";

export function ExtendHowItWorks({ content, onCtaClick }: { content: ExtendHowItWorksContent; onCtaClick: () => void }) {
  return (
    <section className="section ext-section" aria-labelledby="ext-how-title">
      <div className="container">
        <SectionHead
          heading={content}
          id="ext-how-title"
          action={
            <button type="button" className="btn btn-secondary" onClick={onCtaClick} data-testid="button-extend-how-cta">
              {content.ctaLabel} <Icon name="arrow_upward" />
            </button>
          }
        />
        {content.subtitle && <p className="muted ext-how-sub">{content.subtitle}</p>}
        <div className="ext-steps" role="list">
          {content.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} className="card card-pad ext-step" role="listitem">
              <div className="ext-step-top">
                <span className="ext-step-n">{i + 1}</span>
                {s.badge && <span className="ext-step-badge">{s.badge}</span>}
              </div>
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
