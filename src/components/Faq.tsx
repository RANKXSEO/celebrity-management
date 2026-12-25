import ContentRenderer from "@/components/ContentRenderer";

/** Question list. Native <details>, so it opens without any script and the answers are in the page for search engines. */
const Faq = ({ items }: { items: { q: string; a: string }[] }) => (
  <div className="border-t border-border">
    {items.map((f) => (
      <details key={f.q} className="faq border-b border-border">
        <summary className="flex items-start justify-between gap-4 py-4 text-[17px] font-semibold leading-snug text-foreground hover:text-accent">
          {f.q}
          <span className="faq-mark" aria-hidden="true" />
        </summary>
        <ContentRenderer content={f.a} className="pb-5 max-w-[65ch] text-base leading-relaxed text-muted-foreground" />
      </details>
    ))}
  </div>
);

export default Faq;
