import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import LinkRow from "@/components/LinkRow";
import CtaBanner from "@/components/CtaBanner";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";

const ReviewsPage = () => {
  usePageSEO({
    title: "Reputation Management Reviews: How to Check Evidence",
    description: "How to evaluate reputation management reviews, campaign evidence and provider promises. Ask for genuine references and inspect the scope before hiring.",

  });

  return (
    <PageLayout>

      <section className="page-head">
        <div className="wrap">
          <h1 className="page-title">
            Celebrity Reputation Management Reviews
          </h1>
          <p className="lede">
            Evaluate the evidence behind claims about <Link to="/services" className="text-link">online reputation management services</Link>.
          </p>
        </div>
      </section>

      <section className="band bg-background">
        <div className="wrap article">
          <h2 className="font-display text-2xl mb-4">What should you verify before hiring?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Ask for genuine third-party references, a clear scope and an explanation of how results were measured. A success rate without a sample, period and definition is not enough. Confidential work can be discussed through consented references or redacted records, but an anonymous quote alone does not establish a result.</p>
          <h2 className="font-display text-2xl mb-4">How do you assess a case result?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Check the baseline query set, the dates, the target URLs and whether the claimed outcome was removal, delisting or ranking change. Those are different outcomes. Ask what remains online, what can return and which decisions depend on another party.</p>
          <h2 className="font-display text-2xl mb-4">What questions should a provider answer?</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">Who will handle the work? Which policies justify each removal request? What deliverables are included? How are rejected requests reported? Is Wikipedia work disclosed? Start with our <Link to="/blog/how-to-choose-a-reputation-management-company" className="text-link">provider selection guide</Link> and <Link to="/wikipedia-policy" className="text-link">Wikipedia policy</Link>, then <Link to="/contact" className="text-link">contact us</Link> for a case-specific assessment. The overview of <Link to="/" className="text-link">reputation management for public figures</Link> shows which routes exist.</p>
          <LinkRow title="Services people compare most">
            <li><Link to="/services/negative-search-results" className="text-link">Negative result suppression</Link></li>
            <li><Link to="/services/celebrity-crisis-management" className="text-link">Celebrity crisis management</Link></li>
            <li><Link to="/services/wikipedia-for-celebrities" className="text-link">Wikipedia management</Link></li>
            <li><Link to="/services/ai-search-reputation" className="text-link">AI search reputation</Link></li>
            <li><Link to="/services/google-review-removal" className="text-link">Google review removal</Link></li>
            <li><Link to="/who-we-serve/actors-entertainers" className="text-link">Reputation management for actors</Link></li>
            <li><Link to="/who-we-serve/athletes-sports-stars" className="text-link">Reputation management for athletes</Link></li>
          </LinkRow>
        </div>
      </section>

      <CtaBanner title="Check us the same way" text="Send us your links. The audit is free, and every claim in it names the page and the rule it is based on." />
    </PageLayout>
  );
};

export default ReviewsPage;
