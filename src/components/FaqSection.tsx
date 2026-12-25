import { Link } from "react-router-dom";
import Faq from "./Faq";

export const faqs = [
  { q: "What does reputation management involve?", a: "It begins with an audit of search results, public profiles and exposed information. The plan separates eligible removal requests, publisher corrections, useful competing content and monitoring. Public figures, executives and businesses may need different combinations of this work." },
  { q: "How long does it take?", a: "There is no universal completion date. Policy reviews depend on eligibility, publishers decide corrections, and rankings depend on the competing results. Ask for milestones and reporting rather than a guaranteed first-page deadline." },
  { q: "How much does it cost?", a: "Scope depends on the affected URLs, content needs and available routes. Request an itemized proposal with deliverables, exclusions and review points. The initial audit is free." },
  { q: "Can accurate negative news be deleted?", a: "Not simply because it is unfavorable. A correction needs evidence; removal needs an applicable policy, legal route or publisher decision. Suppression addresses visibility while the original remains accessible." },
  { q: "Can you control what AI assistants say?", a: "No agency controls a model’s answers. We can document inaccurate claims, assess cited sources, improve official information and request corrections where justified. Answers vary by prompt, platform and retrieval behavior." },
  { q: "How do you work with Wikipedia?", a: "We assess independent sourcing and notability, disclose paid contributions and request evidence-based corrections through Talk pages. Volunteers decide what is accepted. We do not guarantee a page or remove well-sourced criticism." },
  { q: "Does removal from Google delete a webpage?", a: "No. Google delisting concerns search visibility. Source removal changes or deletes content at the publisher or platform. Copies may exist elsewhere and require separate assessment." },
  { q: "Can I use monitoring without a suppression campaign?", a: "Yes. Monitoring records priority queries, new coverage and recurring privacy exposure. It helps identify changes but does not prevent all negative content or guarantee rankings." },
];

const FaqSection = () => (
  <section id="faq" className="py-[clamp(56px,7vw,100px)] bg-card border-y border-border" aria-labelledby="faq-title">
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.7fr] gap-8 lg:gap-16">
      <div>
        <h2 id="faq-title" className="section-title">Celebrity reputation management: questions and answers</h2>
        <p className="mt-4 text-lg text-muted-foreground">More background is in our <Link to="/resources" className="text-link">free resources</Link>.</p>
      </div>
      <Faq items={faqs} />
    </div>
  </section>
);

export default FaqSection;
