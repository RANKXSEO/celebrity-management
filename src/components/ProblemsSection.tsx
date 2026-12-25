import { Link } from "react-router-dom";

const problems = [
  { title: "An old tabloid story keeps coming back", desc: "It is years old and still on page one when someone looks you up.", link: "/solutions/paparazzi-tabloid-content" },
  { title: "A post has turned into a pile-on", desc: "First a hashtag, then an article, then a lasting search result.", link: "/solutions/cancel-culture-reputation-repair" },
  { title: "Someone is publishing false claims", desc: "Blog posts, forum threads or anonymous accusations that look credible.", link: "/solutions/defamation-fake-news-removal" },
  { title: "Private photos or messages leaked", desc: "Platforms and Google have removal routes for much of this. Speed helps.", link: "/solutions/leaked-content-removal" },
  { title: "An old arrest still shows up", desc: "Dismissed or decades old, but it ranks as if it happened last week.", link: "/solutions/old-arrest-records-online" },
  { title: "The scandal is over, the results are not", desc: "The news moved on. The first page for your name did not.", link: "/solutions/scandal-recovery" },
];

const ProblemsSection = () => (
  <section className="band" aria-labelledby="problems-title">
    <div className="wrap">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-x-14 gap-y-4 items-end">
        <h2 id="problems-title" className="section-title">What are you dealing with?</h2>
        <p className="lede">Pick the closest one. Each page says what can be removed, what can only be outranked and what to do first.</p>
      </div>
      <ul className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10">
        {problems.map((p) => (
          <li key={p.link} className="border-t border-border">
            <Link to={p.link} className="group block pt-5 pb-9">
              <h3 className="text-[1.35rem] leading-tight underline decoration-transparent underline-offset-4 decoration-2 group-hover:decoration-accent">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/solutions" className="text-link text-lg">All reputation problems we work on</Link>
    </div>
  </section>
);

export default ProblemsSection;
