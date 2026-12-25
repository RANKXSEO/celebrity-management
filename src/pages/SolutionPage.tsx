import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import LinkRow from "@/components/LinkRow";
import ContentRenderer from "@/components/ContentRenderer";
import TableOfContents from "@/components/TableOfContents";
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

  if (!page) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Page not found</h1><Link to="/solutions" className="text-accent mt-4 inline-block">← Back to solutions</Link></div></PageLayout>;

  return (
    <PageLayout>
      <section className="page-head">
        <div className="wrap">
          <Crumbs hub="/solutions" label="Solutions" here={page.h1} />
          <h1 className="page-title">{page.h1}</h1>
          <p className="lede">{page.heroDesc}</p>
          <CtaPair />
        </div>
      </section>

      <section className="band bg-background">
        <div className="wrap article">
                    <TableOfContents headings={page.sections.map((s) => s.title)} />

          {page.sections.map((sec, i) => (
            <div key={i} className="mb-10">
              <h2 id={slugifyHeading(sec.title)} className="font-display mb-3 scroll-mt-24">{sec.title}</h2>
              <ContentRenderer content={sec.content} className="text-muted-foreground text-base leading-relaxed whitespace-pre-line" />
            </div>
          ))}

          <aside className="bg-card p-6 sm:p-8 mb-12">
            <h2 className="font-display text-2xl font-semibold">Is this happening right now?</h2>
            <p className="mt-1.5 mb-4 text-muted-foreground">Save links and screenshots first, then call or send us the details. If you want to read up first, use our <Link to="/resources" className="text-link">free reputation management resources</Link>.</p>
            <Link to="/free-consultation" className="btn btn-main">Send my case confidentially</Link>
          </aside>

          <LinkRow title="Services for this">
              {page.relatedServices.map((rs) => (
                <li key={rs.slug}><Link to={`/services/${rs.slug}`} className="text-link">{rs.anchor}</Link></li>
              ))}
            </LinkRow>

          {page.relatedBlog.length > 0 && (
            <LinkRow title="Guides">
                {page.relatedBlog.map((rb) => (
                  <li key={rb.slug}><Link to={`/blog/${rb.slug}`} className="text-link">{rb.anchor}</Link></li>
                ))}
              </LinkRow>
          )}

          {/* Reverse-silo: same-silo siblings + equity up to hub */}
          <RelatedLinks
            title="Other problems"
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
