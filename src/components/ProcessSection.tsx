import { Link } from "react-router-dom";

const steps = [
  { title: "Audit", desc: "We look up your name on Google, Wikipedia, in AI answers and on social media, and list every link that matters. Free." },
  { title: "Plan", desc: "You get the list back with a route, a reason and a price for each link. Nothing starts without your approval." },
  { title: "Work", desc: "Requests, corrections and new coverage run at the same time. Reports separate what we did from what others decided." },
  { title: "Watch", desc: "We check the same searches again and again, because copies appear and data comes back." },
];
const rows = [
  { link: "people-search listing", finding: "Home address is public", route: "Take down", by: "Site, then Google" },
  { link: "news article, 2014", finding: "Accurate, outdated headline", route: "Update or outrank", by: "Editor, Google" },
  { link: "Wikipedia, career section", finding: "Claim without a source", route: "Correct", by: "Wikipedia volunteers" },
  { link: "AI answer to “who is …”", finding: "Repeats the same claim", route: "Fix the source", by: "Follows Wikipedia" },
];

const ProcessSection = () => (
  <section id="process" className="band bg-card" aria-labelledby="process-title">
    <div className="wrap">
      <h2 id="process-title" className="section-title max-w-[18ch]">You see the plan before you pay for it</h2>
      <figure className="mt-10 bg-white border border-border rounded-[6px] proof">
        <figcaption className="px-5 sm:px-8 pt-6 pb-4 flex flex-wrap justify-between gap-x-6 gap-y-1"><strong className="text-lg">Reputation audit</strong><span className="text-muted-foreground">Sample page with invented entries</span></figcaption>
        <table className="w-full text-left max-md:block">
          <thead className="max-md:hidden"><tr className="text-[15px] text-muted-foreground">{["Link", "What we found", "Route", "Who decides"].map((h) => <th key={h} scope="col" className="font-normal px-8 py-2.5 border-t border-border">{h}</th>)}</tr></thead>
          <tbody className="max-md:block">
            {rows.map((r) => (
              <tr key={r.link} className="border-t border-border max-md:block max-md:px-5 max-md:py-4">
                <th scope="row" className="font-semibold md:px-8 md:py-4 max-md:block">{r.link}</th>
                <td className="md:px-8 md:py-4 max-md:block text-muted-foreground">{r.finding}</td>
                <td className="md:px-8 md:py-4 max-md:block text-accent font-semibold">{r.route}</td>
                <td className="md:px-8 md:py-4 max-md:block text-muted-foreground"><span className="md:hidden">Decided by: </span>{r.by}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
      <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-9">
        {steps.map((s, i) => (
          <li key={s.title}>
            <h3 className="text-xl"><span className="text-accent">{i + 1}</span>&ensp;{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-lg">Two questions everyone asks: <Link to="/blog/how-long-does-reputation-management-take" className="text-link">how long it takes</Link> and <Link to="/blog/celebrity-reputation-management-cost" className="text-link">what it costs</Link>.</p>
    </div>
  </section>
);

export default ProcessSection;
