import { Link } from "react-router-dom";
import SmartLink from "@/components/SmartLink";

const pillars = [
  {
    h3: "Website Takedown Service for Permanent Source-Level Removal",
    body: "A website takedown service assesses copyright, privacy and platform-policy routes at the source. Eligibility depends on the evidence and jurisdiction. Removing one page does not prevent copies appearing elsewhere.",
    link: "/services/website-takedown-service",
    cta: "Explore the website takedown service",
  },
  {
    h3: "Negative Search Result Suppression on Google",
    body: "Accurate reporting often cannot be deleted. Search suppression builds relevant owned and earned assets to compete for your name. Rankings and timelines depend on the query and existing coverage; outcomes are not guaranteed.",
    link: "/services/negative-search-results",
    cta: "How Google suppression works",
  },
  {
    h3: "Mugshot Removal from Mugshots.com and Aggregators",
    body: "Mugshot publishing sites and arrest-record aggregators monetise public-records data with no regard for whether charges were dismissed or expunged. We work on the listing at the source, not just on the Google result.",
    link: "/services/mugshot-removal",
    cta: "See the mugshot removal process",
  },
  {
    h3: "Wikipedia Page Management for Public Figures",
    body: "Wikipedia feeds Google Knowledge Panels, ChatGPT, Gemini, and Perplexity. A vandalised or biased page poisons every downstream answer. Our policy-compliant editors fix the page properly and monitor it for ongoing accuracy.",
    link: "/services/wikipedia-for-celebrities",
    cta: "Wikipedia for celebrities",
  },
  {
    h3: "AI Search Reputation Management (GEO)",
    body: "Generative Engine Optimisation reshapes the source material that ChatGPT, Gemini, Perplexity, and Copilot draw from when answering questions about you. There is no 'page two' in AI search — the first paragraph is everything.",
    link: "/services/ai-search-reputation",
    cta: "Fix what AI says about you",
  },
  {
    h3: 'Personal Reputation Management for Individuals',
    body: 'Separate your personal search profile from a company controversy, correct factual errors and assess privacy exposure. A URL-by-URL plan distinguishes removal eligibility from authority building.',
    link: '/services/personal-reputation-management', cta: 'Personal reputation services',
  },
  {
    h3: 'Remove Personal Information From the Internet',
    body: 'Data-broker opt-outs address source listings; Google privacy requests address eligible search results. Both need monitoring because information can be republished.',
    link: '/services/people-search-removal', cta: 'Personal information removal',
  },
  {
    h3: 'DMCA Takedown and Leaked Content Response',
    body: 'Copyright notices require ownership or authorization. Privacy and nonconsensual-imagery policies may offer separate routes when copyright is not the right basis.',
    link: '/solutions/leaked-content-removal', cta: 'Leaked content response',
  },
  {
    h3: 'Digital PR for Executives and Businesses',
    body: 'Build credible public coverage through sourced stories, interviews and expert commentary. Editors choose what to publish; paid features are not guaranteed earned media.',
    link: '/services/digital-pr-tier-one-placements', cta: 'Digital PR and media outreach',
  },
  {
    h3: 'Reputation Monitoring and Protection',
    body: 'Track priority queries, new coverage and recurring privacy exposure. Compare a consistent baseline so reports distinguish completed work from actual visibility changes.',
    link: '/services/reputation-protection', cta: 'Reputation monitoring',
  },
  {
    h3: "Celebrity Crisis Management",
    body: "Scandals, viral pile-ons, leaked content, and false allegations are won or lost in the first 48 hours. Call the crisis line, and we start with the facts, the sources and who must approve a response.",
    link: "/services/celebrity-crisis-management",
    cta: "Crisis management details",
  },
];

const TopicalAuthoritySection = () => (
  <section className="py-[clamp(56px,7vw,100px)] bg-background" aria-labelledby="routes-title">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="routes-title" className="section-title max-w-[26ch]">Which route fits which kind of content</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground max-w-[65ch]">
        Every case mixes several routes, from a source-level <SmartLink to="/services/website-takedown-service" className="text-link" /> and <SmartLink to="/services/google-results-removal" className="text-link" /> to <SmartLink to="/services/ai-search-reputation" className="text-link" />. The aim stays the same: when someone searches your name, they find what is true.
      </p>
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-9">
        {pillars.map((p) => (
          <article key={p.h3} className="border-t-2 border-gold pt-4">
            <h3 className="font-display text-[1.4rem] font-semibold leading-tight">{p.h3}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{p.body}</p>
            <Link to={p.link} className="text-link inline-block mt-2 py-1">{p.cta}</Link>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default TopicalAuthoritySection;
