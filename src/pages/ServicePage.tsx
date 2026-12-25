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
import Faq from "@/components/Faq";
import { neighbours } from "@/lib/site";
import { servicePages } from "@/data/servicePages";
import { solutionPages } from "@/data/solutionPages";
import { audiencePages } from "@/data/audiencePages";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";
import { slugifyHeading } from "@/lib/slugify";


const ServicePage = () => {
  const { slug } = useParams();
  const page = servicePages.find((p) => p.slug === slug);

  const jsonLd = useMemo(() => page ? {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": page.h1,
        "description": page.metaDesc,
        "provider": { "@id": `${BASE_URL}/#organization` },
        "areaServed": { "@type": "Country", "name": "Worldwide" },
        "serviceType": page.h1,
        "url": `${BASE_URL}/services/${page.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": `${BASE_URL}/services` },
          { "@type": "ListItem", "position": 3, "name": page.h1, "item": `${BASE_URL}/services/${page.slug}` },
        ],
      },
      ...(page.process && page.process.length > 0 ? [{
        "@type": "HowTo",
        "name": `How ${page.h1} Works`,
        "description": page.metaDesc,
        "step": page.process.map((s, i) => ({
          "@type": "HowToStep",
          "position": i + 1,
          "name": s.step,
          "text": s.desc,
        })),
      }] : []),
      ...(page.faqs.length > 0 ? [{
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
    title: page ? page.title : "Service Not Found",
    description: page?.metaDesc || "",
    jsonLd,
    noindex: !page,
  });

  const tocHeadings = page
    ? [
        ...page.sections.map((s) => s.title),
        ...(page.process && page.process.length > 0 ? ["Our Process"] : []),
        ...(page.faqs.length > 0 ? ["Frequently Asked Questions"] : []),
      ]
    : [];

  if (!page) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Service not found</h1><Link to="/services" className="text-accent mt-4 inline-block">← Back to all services</Link></div></PageLayout>;


  return (
    <PageLayout>
      {/* Hero */}
      <section className="page-head">
        <div className="wrap">
          <Crumbs hub="/services" label="Services" here={page.h1} />
          <h1 className="page-title">{page.h1}</h1>
          <p className="lede">{page.heroDesc}</p>
          <CtaPair />
        </div>
      </section>

      {/* Content sections */}
      <section className="band bg-background">
        <div className="wrap article">
          <TableOfContents headings={tocHeadings} />

          {page.sections.map((sec, i) => (
            <div key={i} className="mb-10">
              <h2 id={slugifyHeading(sec.title)} className="font-display mb-3 scroll-mt-24">{sec.title}</h2>
              {sec.content.split('\n\n').map((paragraph, j) => <ContentRenderer key={j} content={paragraph} className="text-muted-foreground text-base leading-relaxed mb-4" />)}
            </div>
          ))}

          {/* Process steps */}
          {page.process && (
            <div className="mb-12">
              <h2 id={slugifyHeading("Our Process")} className="font-display mb-6 scroll-mt-24">Our Process</h2>

              <div>
                {page.process.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 border-t border-border py-5">
                    <div className="w-6 flex-shrink-0 text-lg font-extrabold text-accent">{i + 1}</div>
                    <div>
                      <h3 className="text-lg text-foreground mb-1">{step.step}</h3>
                      <ContentRenderer content={step.desc} className="text-sm text-muted-foreground leading-relaxed" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <aside className="bg-card p-6 sm:p-8 mb-12">
            <h2 className="font-display text-2xl font-semibold">Not sure this is the right service?</h2>
            <p className="mt-1.5 mb-4 text-muted-foreground">The free audit tells you which routes apply to your links, and which do not. Comparing providers? Read <Link to="/reviews" className="text-link">{["how to check reputation management reviews", "what to verify before you hire", "how to judge a claimed result"][servicePages.indexOf(page) % 3]}</Link> first.</p>
            <Link to="/free-consultation" className="btn btn-main">Check my case for free</Link>
          </aside>

          {/* Related services */}
          {page.relatedServices.length > 0 && (
            <LinkRow title="Often combined with">
                {page.relatedServices.map((rs) => (
                  <li key={rs.slug}>
                    <Link to={`/services/${rs.slug}`} className="text-link">
                      {rs.title}
                    </Link>
                  </li>
                ))}
              </LinkRow>
          )}

          {/* Related blog posts */}
          {page.relatedBlog.length > 0 && (
            <LinkRow title="Guides">
                {page.relatedBlog.map((rb) => (
                  <li key={rb.slug}>
                    <Link to={`/blog/${rb.slug}`} className="text-link">
                      {rb.title}
                    </Link>
                  </li>
                ))}
              </LinkRow>
          )}

          {/* FAQ */}
          {page.faqs.length > 0 && (
            <div className="mb-10">
              <h2 id={slugifyHeading("Frequently Asked Questions")} className="font-display text-xl font-bold mb-4 scroll-mt-24">Frequently Asked Questions</h2>
              <Faq items={page.faqs} />
            </div>
          )}

          {/* Reverse-silo: same-silo siblings + equity up to hub */}
          <RelatedLinks
            title="Other services"
            siblings={neighbours(servicePages, page.slug)
              .map(s => `/services/${s.slug}`)}
            hubUp={{ to: "/services" }}
          />

          {/* Problems this service is used for, taken from the solution pages that name it */}
          <RelatedLinks
            title="Problems this service is used for"
            siblings={(solutionPages.filter((x) => x.relatedServices.some((r) => r.slug === page.slug)).length
              ? solutionPages.filter((x) => x.relatedServices.some((r) => r.slug === page.slug))
              : neighbours(solutionPages, solutionPages[servicePages.indexOf(page) % solutionPages.length].slug, 2)
            ).slice(0, 3).map((x) => `/solutions/${x.slug}`)}
            bridges={audiencePages.filter((a) => a.relevantServices.some((r) => r.slug === page.slug)).slice(0, 2).map((a) => `/who-we-serve/${a.slug}`)}
            hubUp={{ to: "/solutions" }}
          />

        </div>
      </section>
      <CtaBanner />
    </PageLayout>
  );
};

export default ServicePage;
