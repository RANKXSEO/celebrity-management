import { Link } from "react-router-dom";
import { useMemo } from "react";
import PageLayout from "@/components/PageLayout";
import HubIntro, { faqJsonLd } from "@/components/HubIntro";
import CtaBanner from "@/components/CtaBanner";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";

const HUB_FAQS = [
  { q: "Are these resources really free?", a: "Yes — every guide, checklist, and pricing breakdown linked from this page is fully public and free. Start with the [free reputation audit](/free-consultation) that turns these frameworks into a personalised plan for your specific situation." },
  { q: "Which resource should I read first?", a: "If you have a live crisis right now, start with [The First 48 Hours After a Story Breaks](/blog/first-48-hours-celebrity-crisis). If you're trying to understand the space generally, start with [The Complete Guide to Celebrity Reputation Management](/blog/what-is-celebrity-reputation-management). If you're evaluating cost, start with our [pricing guide](/blog/celebrity-reputation-management-cost)." },
  { q: "Can I share or cite these guides?", a: "Yes — we encourage it. Please link to the original source. For interview or expert-commentary requests, use our [contact page](/contact)." },
  { q: "Do you have anything for lawyers or PR agencies I already work with?", a: "Our [reputation management vs PR guide](/blog/reputation-management-vs-pr) explains the division of work. The [defamation guide](/blog/can-you-sue-for-online-defamation) offers general background, not legal advice; a qualified lawyer should assess the specific facts and jurisdiction." },
  { q: "How should I check whether guidance is current?", a: "Check the cited platform policy or legal source before acting. A publication date alone does not establish that a procedure still applies, and we do not claim a quarterly review schedule for every guide." },
];

const HUB_INTRO = `Reputation management questions organized into free, plain-English resources you can read, save, and use even if you never engage us. The guides below cover the questions we hear most often: what reputation management actually is, what it costs, how long it takes, what the warning signs look like, and what to do in the first 48 hours of a live crisis.

Nothing here is gated behind a form; nothing here is a sales pitch. If after reading you decide a personalised assessment would help, our [free reputation audit](/free-consultation) is the next step — but the resources themselves are yours to keep.`;


const ResourcesPage = () => {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "Celebrity Reputation Management Resources & Free Guides",
        "url": `${BASE_URL}/resources`,
        "isPartOf": { "@id": `${BASE_URL}/#website` },
      },
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
        { "@type": "ListItem", "position": 2, "name": "Resources", "item": `${BASE_URL}/resources` },
      ]},
      faqJsonLd(HUB_FAQS),
    ],
  }), []);

  usePageSEO({
    title: "Free Celebrity Reputation Management Resources & Guides",
    description: "Free reputation management guides for public figures and businesses: crisis planning, quote comparisons, privacy and eligible content removal.",
    jsonLd,
  });
  return (
    <PageLayout>
      <section className="page-head">
        <div className="wrap">
          <h1 className="page-title">
            Celebrity Reputation Resources
          </h1>
          <p className="lede">
            Free guides, checklists, and expert insights to help you understand and protect your online reputation.
          </p>
        </div>
      </section>

      <section className="band bg-background">
        <div className="wrap">
          <HubIntro intro={HUB_INTRO} faqs={HUB_FAQS} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 mb-12">

            {[
              {
                to: "/blog/what-is-celebrity-reputation-management",
                title: "The Complete Guide to Celebrity Reputation Management (2026)",
                desc: "A starting point for search suppression, eligible removal, crisis communications and provider selection, with links to more detailed guides.",
              },
              {
                to: "/blog/first-48-hours-celebrity-crisis",
                title: "The 48-Hour Crisis Checklist",
                desc: "A step-by-step action plan for the first 48 hours after a reputation crisis. What to do, who to call, what to avoid. Save it before you need it — because when you need it, you won't have time to search.",
              },
              {
                to: "/blog/celebrity-reputation-management-cost",
                title: "How Much Does Celebrity Reputation Management Cost?",
                desc: "Compare scope, deliverables, fee models, response hours and asset ownership before signing. No unsupported market averages or invented agency rates.",
              },
              {
                to: "/blog/signs-you-need-reputation-management",
                title: "10 Warning Signs You Need a Reputation Manager",
                desc: "Not sure if you need professional help? These ten indicators — from what Google shows to what AI says about you — help you assess whether your reputation requires intervention.",
              },
            ].map((item, i) => (
              <div key={item.to}>
                <Link to={item.to} className="block border-t border-border pt-5 pb-7 group h-full">
                  <h2 className="text-xl text-foreground group-hover:text-accent mb-2">{item.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </Link>
              </div>
            ))}
          </div>

          {/* Topic clusters */}
          <h2 className="font-display text-2xl font-bold mb-6">Browse by Topic</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 mb-12">
            {[
              { title: "Crisis Management", links: [
                { to: "/blog/first-48-hours-celebrity-crisis", label: "The first 48 hours after a story breaks" },
                { to: "/blog/surviving-cancel-culture", label: "How to survive a cancel culture attack" },
                { to: "/blog/social-media-crisis-guide", label: "Social media crisis management guide" },
                { to: "/services/celebrity-crisis-management", label: "Our crisis management services" },
              ]},
              { title: "Google & Search Results", links: [
                { to: "/blog/how-long-suppress-negative-google", label: "How long to suppress negative results" },
                { to: "/blog/google-knowledge-panel-guide", label: "Knowledge Panel complete guide" },
                { to: "/blog/old-tabloid-articles-ranking", label: "Why old tabloid articles keep ranking" },
                { to: "/services/negative-search-results", label: "Our suppression services" },
              ]},
              { title: "Wikipedia & AI Search", links: [
                { to: "/blog/how-to-get-wikipedia-page", label: "Getting a Wikipedia page" },
                { to: "/blog/what-chatgpt-says-about-you", label: "What does ChatGPT say about you?" },
                { to: "/blog/wikipedia-notability-explained", label: "Wikipedia notability explained" },
                { to: "/services/ai-search-reputation", label: "Our AI search services" },
              ]},
            ].map((cluster) => (
              <div key={cluster.title} className="border-t border-border py-5">
                <h3 className="text-lg text-foreground mb-3">{cluster.title}</h3>
                <ul className="space-y-2">
                  {cluster.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </section>
      <CtaBanner title="Want advice on your own case?" />
    </PageLayout>
  );
};

export default ResourcesPage;
