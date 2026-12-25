import { ReactNode } from "react";
import Faq from "@/components/Faq";
import ContentRenderer from "@/components/ContentRenderer";
import AuthorByline, { DEFAULT_UPDATED } from "@/components/AuthorByline";
import { slugifyHeading } from "@/lib/slugify";

interface HubIntroProps {
  /** Long-form intro paragraphs (markdown links supported) rendered under H1 */
  intro: string;
  /** Optional H2-led sections for topical depth */
  sections?: { title: string; content: string }[];
  /** FAQ items — also emitted as FAQPage JSON-LD by the parent page */
  faqs?: { q: string; a: string }[];
  /** Extra content to render before the FAQ (e.g. topic index) */
  children?: ReactNode;
}

const HubIntro = ({ intro, sections, faqs, children }: HubIntroProps) => {
  return (
    <>
      <div className="max-w-[800px] mx-auto mb-12">
        <AuthorByline updated={DEFAULT_UPDATED} />
        <ContentRenderer content={intro} className="text-muted-foreground text-base leading-relaxed" />
      </div>

      {sections && sections.map((s, i) => (
        <div key={i} className="max-w-[800px] mx-auto mb-10">
          <h2 id={slugifyHeading(s.title)} className="font-display text-[clamp(1.5rem,2.5vw,2rem)] mb-3 scroll-mt-24">{s.title}</h2>
          <ContentRenderer content={s.content} className="text-muted-foreground text-base leading-relaxed" />
        </div>
      ))}

      {children}

      {faqs && faqs.length > 0 && (
        <div className="max-w-[800px] mx-auto mb-12 mt-12">
          <h2 id={slugifyHeading("Frequently Asked Questions")} className="font-display text-2xl font-bold mb-4 scroll-mt-24">Frequently Asked Questions</h2>
          <Faq items={faqs} />
        </div>
      )}
    </>
  );
};

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*+/g, "");

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "mainEntity": faqs.map(f => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": plain(f.a) },
  })),
});

export default HubIntro;
