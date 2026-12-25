import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import ContentRenderer from "@/components/ContentRenderer";
import TableOfContents from "@/components/TableOfContents";
import AuthorByline, { DEFAULT_UPDATED } from "@/components/AuthorByline";
import RelatedLinks from "@/components/RelatedLinks";
import Crumbs from "@/components/Crumbs";
import CtaPair from "@/components/CtaPair";
import CtaBanner from "@/components/CtaBanner";
import { neighbours } from "@/lib/site";
import { solutionPages } from "@/data/solutionPages";
import { servicePages } from "@/data/servicePages";
import { audiencePages } from "@/data/audiencePages";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";
import { slugifyHeading } from "@/lib/slugify";

const SolutionPage = () => {
  const { slug } = useParams();
  const page = solutionPages.find((p) => p.slug === slug);
  // openFaq removed — SolutionPage doesn't render inline FAQ accordions

  const jsonLd = useMemo(() => page ? {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "name": page.h1,
        "description": page.metaDesc,
        "url": `${BASE_URL}/solutions/${page.slug}`,
        "isPartOf": { "@id": `${BASE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Solutions", "item": `${BASE_URL}/solutions` },
          { "@type": "ListItem", "position": 3, "name": page.h1, "item": `${BASE_URL}/solutions/${page.slug}` },
        ],
      },
    ],
  } : undefined, [page]);

  usePageSEO({
    title: page ? page.title : "Solution Not Found",
    description: page?.metaDesc || "",
    jsonLd,
    noindex: !page,
  });

  if (!page) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Page not found</h1><Link to="/solutions" className="text-gold mt-4 inline-block">← Back to solutions</Link></div></PageLayout>;

  return (
    <PageLayout>
      <section className="bg-primary pt-[118px] pb-[clamp(52px,7vw,80px)]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <Crumbs hub="/solutions" label="Solutions" here={page.h1} />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-primary-foreground font-bold mb-4">{page.h1}</h1>
          <p className="text-primary-foreground/85 text-lg leading-relaxed mb-8">{page.heroDesc}</p>
          <CtaPair />
        </div>
      </section>

      <section className="py-[clamp(52px,7vw,80px)] bg-background">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <AuthorByline updated={DEFAULT_UPDATED} />
          <TableOfContents headings={page.sections.map((s) => s.title)} />

          {page.sections.map((sec, i) => (
            <div key={i} className="mb-10">
              <h2 id={slugifyHeading(sec.title)} className="font-display text-[clamp(1.5rem,2.5vw,2rem)] mb-3 scroll-mt-24">{sec.title}</h2>
              <ContentRenderer content={sec.content} className="text-muted-foreground text-base leading-relaxed whitespace-pre-line" />
            </div>
          ))}

          <aside className="border-l-4 border-gold bg-card px-6 py-5 mb-12">
            <h2 className="font-display text-2xl font-semibold">Is this happening right now?</h2>
            <p className="mt-1.5 mb-4 text-muted-foreground">Save links and screenshots first, then call or send us the details. If you want to read up first, use our <Link to="/resources" className="text-link">free reputation management resources</Link>.</p>
            <Link to="/free-consultation" className="btn btn-gold">Send my case confidentially</Link>
          </aside>

          <div className="bg-card border border-border rounded-sm p-6 mb-10">
            <h3 className="font-display text-xl font-bold mb-3">Related Services</h3>
            <ul className="space-y-2">
              {page.relatedServices.map((rs) => (
                <li key={rs.slug}><Link to={`/services/${rs.slug}`} className="text-link">{rs.anchor}</Link></li>
              ))}
            </ul>
          </div>

          {page.relatedBlog.length > 0 && (
            <div className="bg-card border border-border rounded-sm p-6 mb-10">
              <h3 className="font-display text-xl font-bold mb-3">Further Reading</h3>
              <ul className="space-y-2">
                {page.relatedBlog.map((rb) => (
                  <li key={rb.slug}><Link to={`/blog/${rb.slug}`} className="text-link">{rb.anchor}</Link></li>
                ))}
              </ul>
            </div>
          )}

          {/* Reverse-silo: same-silo siblings + equity up to hub */}
          <RelatedLinks
            title="Other Reputation Solutions We Handle"
            siblings={neighbours(solutionPages, page.slug)
              .map(s => `/solutions/${s.slug}`)}
            hubUp={{ to: "/solutions" }}
          />

          <RelatedLinks
            title="Who this affects most"
            siblings={neighbours(audiencePages, audiencePages[solutionPages.indexOf(page) % audiencePages.length].slug).map((a) => `/who-we-serve/${a.slug}`)}
            hubUp={{ to: "/who-we-serve" }}
          />
        </div>
      </section>
      <CtaBanner title="Every day the wrong page ranks, more people read it" text="Get a free, confidential audit. You will hear what can be achieved and how long it usually takes." />
    </PageLayout>
  );
};

export default SolutionPage;
