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
        <a href={`tel:${content.help.phone.replace(/\s/g, "")}`}><Icon name="call" /> {content.help.phone}</a>
        <a href={`mailto:${content.help.email}`}><Icon name="mail" /> {content.help.email}</a>
      </div>
    </aside>
  );
}
