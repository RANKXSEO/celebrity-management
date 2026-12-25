import { Link } from "react-router-dom";

const limits = [
  <>Guarantee that accurate news disappears, or that a ranking lasts.</>,
  <>Edit Wikipedia without saying who pays us. Our <Link to="/wikipedia-policy" className="text-link">disclosure policy</Link> is public.</>,
  <>Buy fake reviews, invent sources or build networks of empty pages.</>,
  <>Name you as a client, or hint at it, without your consent.</>,
  <>Give legal advice. Where a lawyer is the better first call, we say so: <Link to="/blog/defamation-lawyer-vs-reputation-management" className="text-link">when to sue and when not to</Link>.</>,
];

const LimitsSection = () => (
  <section className="band" aria-labelledby="limits-title">
    <div className="wrap grid lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] gap-x-16 gap-y-8">
      <div>
        <h2 id="limits-title" className="section-title">What we will not do</h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Bad reputation work leaves traces, and those become the next story. More on <Link to="/about" className="text-link">how we work</Link>.</p>
      </div>
      <ul>
        {limits.map((l, i) => <li key={i} className="border-t border-border last:border-b py-5 text-[clamp(1.1rem,1.7vw,1.35rem)] leading-snug font-medium">{l}</li>)}
      </ul>
    </div>
  </section>
);

export default LimitsSection;
