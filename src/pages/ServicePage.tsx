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

  if (!page) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Service not found</h1><Link to="/services" className="text-gold mt-4 inline-block">← Back to all services</Link></div></PageLayout>;


  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-primary pt-[118px] pb-[clamp(52px,7vw,80px)]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <Crumbs hub="/services" label="Services" here={page.h1} />
          <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-primary-foreground font-bold mb-4">{page.h1}</h1>
          <p className="text-primary-foreground/85 text-lg leading-relaxed mb-8">{page.heroDesc}</p>
          <CtaPair />
        </div>
      </section>

      {/* Content sections */}
      <section className="py-[clamp(52px,7vw,80px)] bg-background">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <AuthorByline updated={DEFAULT_UPDATED} />
          <TableOfContents headings={tocHeadings} />

          {page.sections.map((sec, i) => (
            <div key={i} className="mb-10">
              <h2 id={slugifyHeading(sec.title)} className="font-display text-[clamp(1.5rem,2.5vw,2rem)] mb-3 scroll-mt-24">{sec.title}</h2>
              {sec.content.split('\n\n').map((paragraph, j) => <ContentRenderer key={j} content={paragraph} className="text-muted-foreground text-base leading-relaxed mb-4" />)}
            </div>
          ))}

          {/* Process steps */}
          {page.process && (
            <div className="mb-12">
              <h2 id={slugifyHeading("Our Process")} className="font-display text-[clamp(1.5rem,2.5vw,2rem)] mb-6 scroll-mt-24">Our Process</h2>

              <div className="space-y-4">
                {page.process.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 bg-card border border-border rounded-sm p-5">
                    <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0 text-sm font-bold text-gold">{i + 1}</div>
                    <div>
                      <h3 className="font-body text-[15px] font-bold text-foreground mb-1">{step.step}</h3>
                      <ContentRenderer content={step.desc} className="text-sm text-muted-foreground leading-relaxed" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <aside className="border-l-4 border-gold bg-card px-6 py-5 mb-12">
            <h2 className="font-display text-2xl font-semibold">Not sure this is the right service?</h2>
            <p className="mt-1.5 mb-4 text-muted-foreground">The free audit tells you which routes apply to your links, and which do not. Comparing providers? Read <Link to="/reviews" className="text-link">{["how to check reputation management reviews", "what to verify before you hire", "how to judge a claimed result"][servicePages.indexOf(page) % 3]}</Link> first.</p>
            <Link to="/free-consultation" className="btn btn-gold">Check my case for free</Link>
          </aside>

          {/* Related services */}
          {page.relatedServices.length > 0 && (
            <div className="bg-card border border-border rounded-sm p-6 mb-10">
              <h3 className="font-display text-xl font-bold mb-3">Related Reputation Management Services</h3>
              <ul className="space-y-2">
                {page.relatedServices.map((rs) => (
                  <li key={rs.slug}>
                    <Link to={`/services/${rs.slug}`} className="text-link">
                      {rs.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related blog posts */}
          {page.relatedBlog.length > 0 && (
            <div className="bg-card border border-border rounded-sm p-6 mb-10">
              <h3 className="font-display text-xl font-bold mb-3">Expert Guides</h3>
              <ul className="space-y-2">
                {page.relatedBlog.map((rb) => (
                  <li key={rb.slug}>
                    <Link to={`/blog/${rb.slug}`} className="text-link">
                      {rb.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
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
            title="Other Reputation Management Services"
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
