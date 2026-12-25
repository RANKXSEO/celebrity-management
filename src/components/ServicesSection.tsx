import { Link } from "react-router-dom";

const services = [
  { slug: "negative-search-results", title: "Negative Search Result Removal & Suppression", desc: "Assess each negative result for removal eligibility or an accurate competing record. Search suppression changes relative visibility; it does not delete the source or guarantee permanent rankings." },
  { slug: "google-results-removal", title: "Google Content Removal & Takedowns", desc: "DMCA filings, legal demand letters, Google policy violation reports, and direct publisher negotiation. If content qualifies for deletion, we use every route that applies." },
  { slug: "celebrity-crisis-management", title: "Celebrity Crisis Management", desc: "Scandals, false accusations, cancel culture pile-ons, leaked content, arrest records — tell us what was published and where it is spreading. The first 48 hours matter most." },
  { slug: "wikipedia-for-celebrities", title: "Wikipedia Page Creation, Editing & Monitoring", desc: "Your Wikipedia page feeds directly into Google Knowledge Panels and AI search results. We assess notability, prepare disclosed drafts and correction requests, and watch for vandalism, all within Wikipedia's editorial policies." },
  { slug: "knowledge-panel-management", title: "Google Knowledge Panel Optimization", desc: "That information box on the right side of Google is the first thing most people read about you. We claim, verify, and optimise it — correct photo, accurate bio, proper social links, current career details." },
  { slug: "ai-search-reputation", title: "AI Search Reputation & Generative Engine Optimization", desc: "ChatGPT, Google Gemini, Perplexity, and Copilot now summarise public figures in a single paragraph. If your web footprint skews negative, so does the AI's answer. We shape the source material these models rely on." },
  { slug: "social-media-reputation", title: "Social Media Reputation Defense", desc: "Real-time sentiment tracking across Instagram, X, TikTok, Reddit, YouTube, and Threads. Coordinated attack detection, toxic content reporting, platform escalation, and positive narrative amplification." },
  { slug: "review-management", title: "Review & Public Rating Management", desc: "IMDb scores, Google reviews, Rotten Tomatoes ratings, Glassdoor — public ratings influence casting decisions, endorsement deals, and fan perception. We help improve and protect them ethically." },
  { slug: "google-review-removal", title: "Google Review Removal Service", desc: "Fake one-star reviews, competitor attacks, and bot spam can destroy your Google rating overnight. We flag, report, and remove policy-violating reviews through every available channel." },
  { slug: "reputation-protection", title: "Ongoing Reputation Monitoring & Protection", desc: "Web monitoring with early-warning alerts, so new threats are seen while they are still small and easier to answer." },
];

const ServicesSection = () => (
  <section id="services" className="py-[clamp(56px,7vw,100px)] bg-card border-y border-border" aria-labelledby="services-title">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="services-title" className="section-title max-w-[22ch]">Celebrity reputation management services</h2>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground max-w-[62ch]">
        We cover the places where a public name lives: Google search, our <Link to="/services/website-takedown-service" className="text-link">website takedown service</Link>, <Link to="/services/wikipedia-for-celebrities" className="text-link">Wikipedia</Link>, <Link to="/services/ai-search-reputation" className="text-link">AI answers</Link> and social media.
      </p>
      <ul className="mt-10 grid md:grid-cols-2 gap-x-12 border-t border-border">
        {services.map((svc) => (
          <li key={svc.slug} className="border-b border-border">
            <Link to={`/services/${svc.slug}`} className="group block py-6">
              <h3 className="font-display text-2xl font-semibold leading-tight group-hover:text-gold">{svc.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{svc.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-lg">
        <Link to="/services" className="text-link">Compare all services</Link> or read <Link to="/reviews" className="text-link">how to check reputation management reviews</Link> before you hire anyone.
      </p>
    </div>
  </section>
);

export default ServicesSection;
