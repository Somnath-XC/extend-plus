import { Icon } from "@/shell/ui";
import type { ExtendSidebarContent } from "../types";

export function ExtendSidebar({ content }: { content: ExtendSidebarContent }) {
  return (
    <aside className="side ext-side">
      <div className="card card-pad">
        <h2 className="h3 ext-side-title">{content.benefitsTitle}</h2>
        <ul className="ext-benefits">
          {content.benefits.map((b) => (
            <li key={b}>
              <Icon name="check_circle" fill />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="card card-pad ext-help">
        <h2 className="h3 ext-side-title">{content.help.title}</h2>
        <p className="muted small">{content.help.text}</p>
        <a href={content.help.link.href} target="_blank" rel="noopener noreferrer">{content.help.link.label} <Icon name="arrow_forward" /></a>
      </div>
    </aside>
  );
}
