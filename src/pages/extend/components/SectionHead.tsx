import type { ReactNode } from "react";
import { Reveal } from "@/shell/ui";
import type { SectionHeading } from "../types";

/** Eyebrow + title (+ subtitle or action), same layout as the home page section heads. */
export function SectionHead({ heading, id, action }: { heading: SectionHeading; id: string; action?: ReactNode }) {
  return (
    <Reveal className="section-head">
      <div>
        <span className="eyebrow">{heading.eyebrow}</span>
        <h2 id={id} className="h1">{heading.title}</h2>
      </div>
      {action ?? (heading.subtitle && <p className="muted ext-head-sub">{heading.subtitle}</p>)}
    </Reveal>
  );
}
