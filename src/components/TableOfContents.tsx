import { slugifyHeading } from "@/lib/slugify";

interface Props {
  headings: string[];
  label?: string;
}

/**
 * Auto-rendered TOC for long-form pages.
 * Links to slugified H2 IDs that the page must render on its <h2> elements.
 * Improves dwell time, CTR (jump links in SERPs), and helps Google parse
 * topical structure.
 */
const TableOfContents = ({ headings, label = "On this page" }: Props) => {
  if (!headings || headings.length < 3) return null;
  return (
    <details className="toc faq border-y border-border mb-10" open>
      <summary className="flex items-center justify-between gap-4 py-4 font-semibold">{label}<span className="faq-mark" aria-hidden="true" /></summary>
      <nav aria-label="Table of contents">
        <ol className="pb-4 sm:columns-2 gap-8">
          {headings.map((h) => (
            <li key={h} className="break-inside-avoid"><a href={`#${slugifyHeading(h)}`} className="inline-block py-1.5 leading-snug text-muted-foreground underline decoration-border underline-offset-4 hover:text-accent">{h}</a></li>
          ))}
        </ol>
      </nav>
    </details>
  );
};

export default TableOfContents;
