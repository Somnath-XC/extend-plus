import { siteHref } from "@/lib/site";
import { Icon, Reveal } from "@/shell/ui";
import type { ExtendBannerContent } from "../types";
import { ExtendBannerVisual } from "./ExtendBannerVisual";

interface Props {
  content: ExtendBannerContent;
  /** Called by the main CTA, usually to scroll to the form */
  onCtaClick: () => void;
}

export function ExtendBanner({ content, onCtaClick }: Props) {
  return (
    <section className="page-hero ink ext-banner" aria-labelledby="ext-title">
      <div className="glow" />
      <div className="gridlines" />
      <div className="container ext-banner-in">
        <Reveal className="ext-banner-copy">
          <span className="eyebrow on-ink">{content.eyebrow}</span>
          <h1 id="ext-title" className="h1 ext-banner-title">
            <span className="ext-title-hl">{content.titleHighlight}</span>{" "}
            <span className="ext-title-rest">{content.title}</span>
          </h1>
          <p className="ext-banner-sub">{content.subtitle}</p>
          <div className="ext-banner-ctas">
            <button type="button" className="btn btn-accent btn-lg" onClick={onCtaClick} data-testid="button-extend-cta">
              {content.ctaLabel} <Icon name="arrow_downward" />
            </button>
            <a href={siteHref(content.secondaryCta.href)} className="ext-link-on-ink">
              {content.secondaryCta.label} <Icon name="arrow_forward" />
            </a>
          </div>
          <dl className="ext-stats">
            {content.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <ExtendBannerVisual scenes={content.scenes} />
      </div>
    </section>
  );
}
