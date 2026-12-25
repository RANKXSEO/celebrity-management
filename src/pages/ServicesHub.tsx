import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import HubIntro, { faqJsonLd } from "@/components/HubIntro";
import HubCrossLinks from "@/components/HubCrossLinks";
import { servicePages } from "@/data/servicePages";
import CtaBanner from "@/components/CtaBanner";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";
import { useMemo } from "react";

const HUB_FAQS = [
  { q: "What is celebrity reputation management?", a: "Celebrity reputation management (ORM for public figures) is the strategic practice of shaping what Google, Bing, Wikipedia, and AI assistants like ChatGPT return when someone searches your name. It combines [negative search-result suppression](/services/negative-search-results), [Wikipedia stewardship](/services/wikipedia-for-celebrities), [Knowledge Panel control](/services/knowledge-panel-management), [crisis response](/services/celebrity-crisis-management), and increasingly [AI-answer correction](/services/ai-search-reputation)." },
  { q: "How is celebrity reputation management different from PR?", a: "PR shapes what journalists write today; reputation management shapes what search engines and AI assistants return years from now. The two are complementary — most of our engagements coordinate with the client's existing PR team. Read our detailed [reputation management vs PR breakdown](/blog/reputation-management-vs-pr)." },
  { q: "Which service do I actually need?", a: "Start with a [free reputation audit](/free-consultation) — we'll review your Google, Wikipedia, Knowledge Panel, and AI-assistant footprint and tell you exactly which of our services (if any) will move the needle. Many clients need only one or two, not the full stack." },
  { q: "How long until I see results?", a: "It depends on the route. Platforms, publishers and Wikipedia editors decide on their own schedule, and rankings depend on the competing results. We agree milestones and report against a fixed baseline. See [how long suppression takes](/blog/how-long-suppress-negative-google) for a detailed breakdown." },
  { q: "Do you work with anyone or only established celebrities?", a: "We work with public figures across the spectrum — from legacy A-list talent to emerging creators, athletes, executives, and officials. What matters is whether search and AI-answer results are materially affecting your career or business." },
];

const HUB_INTRO = `Every reputation service a public figure realistically needs, planned together so removal, search and PR do not work against each other. The range runs from urgent [crisis response](/services/celebrity-crisis-management) to long-cycle [Wikipedia](/services/wikipedia-for-celebrities) and [Knowledge Panel](/services/knowledge-panel-management) stewardship, plus the newest reputation surface most agencies still don't cover: [AI search reputation](/services/ai-search-reputation) across ChatGPT, Gemini, Perplexity, and Claude.

Every engagement begins the same way: a free, confidential [reputation audit](/free-consultation) across Google, Bing, Wikipedia, Knowledge Panel, YouTube, Reddit, and the four major AI assistants — delivered as a written triage document ranking each threat by SEO authority and career impact. Nothing is billed until the audit is delivered and a written 30/60/90-day plan is approved.`;


const ServicesHub = () => {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "name": "Celebrity Reputation Management Services", "description": "Ten specialised reputation management services for celebrities, athletes, and high-profile public figures.", "url": `${BASE_URL}/services`, "isPartOf": { "@id": `${BASE_URL}/#website` } },
      {
        "@type": "ItemList",
        "name": "Celebrity Reputation Management Services",
        "itemListElement": servicePages.map((s, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "url": `${BASE_URL}/services/${s.slug}`,
          "name": s.h1,
        })),
      },
      { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL }, { "@type": "ListItem", "position": 2, "name": "Services", "item": `${BASE_URL}/services` }] },
      faqJsonLd(HUB_FAQS),
    ],
  }), []);

  usePageSEO({
    title: `${servicePages.length} Celebrity Reputation Management Services (2026)`,
    description: `Compare ${servicePages.length} reputation services for public figures: content removal, search suppression, crisis response, Wikipedia and AI search. Free confidential audit.`,
    jsonLd,
  });
  return (
    <PageLayout>
      <section className="bg-primary pt-[118px] pb-[clamp(52px,7vw,80px)]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-primary-foreground font-bold mb-4">
            Celebrity Reputation Management Services
          </h1>
          <p className="text-primary-foreground/85 text-lg leading-relaxed mb-6">
            Comprehensive reputation management services designed exclusively for celebrities, athletes, and high-profile public figures. From <Link to="/services/negative-search-results" className="text-link">negative content suppression</Link> to <Link to="/services/celebrity-crisis-management" className="text-link">crisis management</Link>.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link to="/free-consultation" className="btn btn-gold">
              Get a Free Reputation Assessment
            </Link>
          </div>
        </div>
      </section>

      <section className="py-[clamp(52px,7vw,80px)] bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <HubIntro
            intro={HUB_INTRO}
           
            faqs={HUB_FAQS}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {servicePages.map((svc, i) => (
              <article key={svc.slug}>
                <Link to={`/services/${svc.slug}`} className="block bg-card border border-border rounded-sm p-6 group h-full">
                  <h2 className="font-body text-[16px] font-bold text-primary mb-2 group-hover:text-gold">{svc.title}</h2>
                  <p className="text-sm text-ink-muted leading-relaxed mb-3">{svc.heroDesc.split(/(?<=[.!?])\s/)[0]}</p>
                  <span className="text-sm font-semibold text-gold inline-flex items-center gap-1.5 group-hover:gap-2.5">
                    Read about this service
                  </span>
                </Link>
              </article>
            ))}
          </div>
          </HubIntro>

          <HubCrossLinks current="/services" />
        </div>
      </section>
      <CtaBanner />
    </PageLayout>
  );
};

export default ServicesHub;
