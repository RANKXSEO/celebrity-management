import { Link } from "react-router-dom";

const steps = [
  { title: "Free reputation audit", desc: "We check your Google results, Knowledge Panel, Wikipedia page, AI answers, social profiles and news coverage. You learn where you stand before you spend anything." },
  { title: "Plan and clear pricing", desc: "Each URL gets a route and a reason. You see deliverables, milestones and price in writing before work starts." },
  { title: "Work on all channels together", desc: "Removal requests, publisher corrections, Wikipedia requests, digital PR and search work run side by side. Reports show what changed and what others decided." },
  { title: "Monitor and protect", desc: "Once results look right, we keep watching, so new problems are seen while they are still small." },
];

const ProcessSection = () => (
  <section id="process" className="py-[clamp(56px,7vw,100px)] bg-card border-y border-border" aria-labelledby="process-title">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="process-title" className="section-title">How the work runs</h2>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="font-display text-4xl leading-none text-gold" aria-hidden="true">{i + 1}</span>
            <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">{s.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.desc}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-lg"><Link to="/blog/how-long-does-reputation-management-take" className="text-link">How long reputation management takes</Link> and <Link to="/blog/celebrity-reputation-management-cost" className="text-link">what it costs</Link>, explained in detail.</p>
    </div>
  </section>
);

export default ProcessSection;
