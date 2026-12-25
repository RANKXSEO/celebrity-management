import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import ContentRenderer from "@/components/ContentRenderer";
import KeyTakeaways from "@/components/KeyTakeaways";
import TableOfContents from "@/components/TableOfContents";
import RelatedLinks from "@/components/RelatedLinks";
import Crumbs from "@/components/Crumbs";
import CtaPair from "@/components/CtaPair";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import { neighbours } from "@/lib/site";
import { audiencePages } from "@/data/audiencePages";
import { servicePages } from "@/data/servicePages";
import { solutionPages } from "@/data/solutionPages";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";
import { slugifyHeading } from "@/lib/slugify";

const AudiencePage = () => {
  const { slug } = useParams();
  const page = audiencePages.find((p) => p.slug === slug);

  const jsonLd = useMemo(() => page ? {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": page.h1,
        "description": page.metaDesc,
        "url": `${BASE_URL}/who-we-serve/${page.slug}`,
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@type": "Thing", "name": page.h1 },
      },
      {
        "@type": "Service",
        "name": page.h1,
        "description": page.metaDesc,
        "provider": { "@id": `${BASE_URL}/#organization` },
        "areaServed": { "@type": "Country", "name": "Worldwide" },
        "serviceType": "Reputation Management",
        "url": `${BASE_URL}/who-we-serve/${page.slug}`,
        "audience": { "@type": "Audience", "audienceType": page.h1.replace(/^Reputation Management for /, "") },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Who We Serve", "item": `${BASE_URL}/who-we-serve` },
          { "@type": "ListItem", "position": 3, "name": page.h1, "item": `${BASE_URL}/who-we-serve/${page.slug}` },
        ],
      },
      ...(page.faqs && page.faqs.length > 0 ? [{
        "@type": "FAQPage",
        "mainEntity": page.faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
        })),
      }] : []),
    ],
  } : undefined, [page]);

  usePageSEO({
    title: page ? page.title : "Page Not Found",
    description: page?.metaDesc || "",
    jsonLd,
    noindex: !page,
  });

  const tocHeadings = page ? [
    ...page.sections.map(s => s.title),
    "The Reputation Challenges You Face",
    "How We Help",
    ...(page.faqs && page.faqs.length > 0 ? ["Frequently Asked Questions"] : []),
  ] : [];

  if (!page) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Page not found</h1><Link to="/who-we-serve" className="text-accent mt-4 inline-block">← Back to who we serve</Link></div></PageLayout>;

  return (
    <PageLayout>
      <section className="page-head">
        <div className="wrap">
          <Crumbs hub="/who-we-serve" label="Who we serve" here={page.h1} />
          <h1 className="page-title">{page.h1}</h1>
          <p className="lede">{page.heroDesc}</p>
          <CtaPair />
        </div>
      </section>

      <section className="band bg-background">
        <div className="wrap article">
                    {page.keyTakeaways && page.keyTakeaways.length > 0 && (
            <KeyTakeaways items={page.keyTakeaways} title="Key takeaways" />
          )}
          <TableOfContents headings={tocHeadings} />

          {/* Long-form SEO sections */}
          {page.sections.map((sec, i) => (
            <div key={i} className="mb-10">
              <h2 id={slugifyHeading(sec.title)} className="font-display mb-3 scroll-mt-24">{sec.title}</h2>
              <ContentRenderer content={sec.content} className="text-muted-foreground text-base leading-relaxed" />
            </div>
          ))}

          <h2 id={slugifyHeading("The Reputation Challenges You Face")} className="font-display text-2xl font-bold mb-6 scroll-mt-24">The Reputation Challenges You Face</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {page.challenges.map((c, i) => (
              <div key={i} className="border-t border-border py-5">
                <h3 className="text-lg text-foreground mb-1.5">{c.title}</h3>
                <ContentRenderer content={c.desc} className="text-sm text-muted-foreground leading-relaxed" />
              </div>
            ))}
          </div>

          <h2 id={slugifyHeading("How We Help")} className="font-display text-2xl font-bold mb-4 scroll-mt-24">How We Help</h2>
          <div className="space-y-4 mb-12">
            {page.relevantServices.map((rs) => (
              <div key={rs.slug} className="flex items-start gap-3 border-t border-border py-5">
                <div>
                  <h3 className="text-lg text-foreground mb-1">{rs.title}</h3>
                  <Link to={`/services/${rs.slug}`} className="text-sm text-accent hover:text-accent-strong font-medium">
                    Learn about {rs.anchor}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          {page.faqs && page.faqs.length > 0 && (
            <div className="mb-12">
              <h2 id={slugifyHeading("Frequently Asked Questions")} className="font-display text-2xl font-bold mb-4 scroll-mt-24">Frequently Asked Questions</h2>
              <Faq items={page.faqs} />
            </div>
          )}

          {/* Reverse-silo: same-silo siblings + equity up to hub */}
          <RelatedLinks
            title="Similar fields"
            siblings={neighbours(audiencePages, page.slug)
              .map(a => `/who-we-serve/${a.slug}`)}
            hubUp={{ to: "/who-we-serve" }}
          />

          <RelatedLinks
            title="Problems we often see in this field"
            siblings={neighbours(solutionPages, solutionPages[audiencePages.indexOf(page) % solutionPages.length].slug).map((x) => `/solutions/${x.slug}`)}
            hubUp={{ to: "/solutions" }}
          />
        </div>
      </section>
      <CtaBanner />
    </PageLayout>
  );
};

export default AudiencePage;
