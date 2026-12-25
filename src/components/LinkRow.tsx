import { ReactNode } from "react";

/** One row of further links: heading on the left, list on the right. */
const LinkRow = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
  <aside aria-label={title} className={`link-row ${className}`}>
    <h2>{title}</h2>
    <ul>{children}</ul>
  </aside>
);

export default LinkRow;
