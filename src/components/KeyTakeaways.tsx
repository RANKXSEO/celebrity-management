// AEO-friendly answer-box at the top of long-form pages.
// LLMs and featured-snippet algorithms preferentially quote bullet lists
// that directly answer the page's primary query.

interface Props {
  items: string[];
  title?: string;
}

const KeyTakeaways = ({ items, title = "Key Takeaways" }: Props) => {
  if (!items || items.length === 0) return null;
  return (
    <aside aria-label={title} className="bg-card p-6 sm:p-8 mb-10">
      <h2 className="mb-3">{title}</h2>
      <ul className="space-y-2.5 list-disc pl-5 marker:text-accent">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </aside>
  );
};

export default KeyTakeaways;
