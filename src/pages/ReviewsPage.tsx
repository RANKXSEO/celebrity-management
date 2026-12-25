import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";

const ReviewsPage = () => {
  usePageSEO({
    title: "Reputation Management Reviews: How to Check Evidence",
    description: "How to evaluate reputation management reviews, campaign evidence and provider promises. Ask for genuine references and inspect the scope before hiring.",

  });

  return (
    <PageLayout>

      <section className="bg-primary pt-[118px] pb-[clamp(52px,7vw,80px)]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] text-primary-foreground font-bold mb-4">
            Celebrity Reputation Management Reviews
          </h1>
          <p className="text-primary-foreground/85 text-lg leading-relaxed mb-6 max-w-[600px] mx-auto">
            Evaluate the evidence behind claims about <Link to="/services" className="text-gold hover:text-gold-light underline-offset-2 hover:underline">online reputation management services</Link>.
          </p>
          <p className="text-primary-foreground/70 text-[13px]">Client confidentiality does not replace verifiable evidence.</p>
        </div>
      </section>

      <section className="py-[clamp(52px,7vw,88px)] bg-background">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl mb-4">What should you verify before hiring?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Ask for genuine third-party references, a clear scope and an explanation of how results were measured. A success rate without a sample, period and definition is not enough. Confidential work can be discussed through consented references or redacted records, but an anonymous quote alone does not establish a result.</p>
          <h2 className="font-display text-2xl mb-4">How do you assess a case result?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Check the baseline query set, the dates, the target URLs and whether the claimed outcome was removal, delisting or ranking change. Those are different outcomes. Ask what remains online, what can return and which decisions depend on another party.</p>
          <h2 className="font-display text-2xl mb-4">What questions should a provider answer?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Who will handle the work? Which policies justify each removal request? What deliverables are included? How are rejected requests reported? Is Wikipedia work disclosed? Start with our <Link to="/blog/how-to-choose-a-reputation-management-company" className="text-link">provider selection guide</Link> and <Link to="/wikipedia-policy" className="text-link">Wikipedia policy</Link>, then <Link to="/contact" className="text-link">contact us</Link> for a case-specific assessment. The overview of <Link to="/" className="text-link">reputation management for public figures</Link> shows which routes exist.</p>
        </div>
      </section>

      {/* Keyword-rich CTA section */}
      <section className="bg-primary py-[clamp(52px,7vw,80px)]">
        <div className="max-w-[640px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] text-primary-foreground font-bold mb-3">
            Ready to Take Control of Your Online Reputation?
          </h2>
          <p className="text-primary-foreground/75 text-base leading-relaxed mb-6">
            Assess our <Link to="/services" className="text-link">celebrity reputation management services</Link> that protect a name. Start with a free, confidential <Link to="/free-consultation" className="text-link">reputation audit</Link>.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link to="/free-consultation" className="btn btn-gold">
              Get Your Free Reputation Audit
            </Link>
            <a href="tel:+16462224346" className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-7 py-3.5 rounded text-base font-medium hover:border-gold-light hover:text-gold-light">
              Call: (646) 222-4346
            </a>
          </div>

          <div className="mt-10 pt-8 border-t border-primary-foreground/[0.07]">
            <h3 className="font-display text-lg text-primary-foreground/70 font-bold mb-3">Explore Our Reputation Management Services</h3>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              <Link to="/services/negative-search-results" className="text-[13px] text-primary-foreground/70 hover:text-gold">Negative Result Suppression</Link>
              <Link to="/services/celebrity-crisis-management" className="text-[13px] text-primary-foreground/70 hover:text-gold">Celebrity Crisis Management</Link>
              <Link to="/services/wikipedia-for-celebrities" className="text-[13px] text-primary-foreground/70 hover:text-gold">Wikipedia Management</Link>
              <Link to="/services/ai-search-reputation" className="text-[13px] text-primary-foreground/70 hover:text-gold">AI Search Reputation</Link>
              <Link to="/services/google-review-removal" className="text-[13px] text-primary-foreground/70 hover:text-gold">Google Review Removal</Link>
              <Link to="/who-we-serve/actors-entertainers" className="text-[13px] text-primary-foreground/70 hover:text-gold">Reputation Management for Actors</Link>
              <Link to="/who-we-serve/athletes-sports-stars" className="text-[13px] text-primary-foreground/70 hover:text-gold">Reputation Management for Athletes</Link>
            </div>
          </div>
        </div>
      </section>

    </PageLayout>
  );
};

export default ReviewsPage;
