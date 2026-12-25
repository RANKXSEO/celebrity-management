import { Link } from "react-router-dom";
import CtaPair from "./CtaPair";

const problems = [
  { title: "Tabloid articles that won't go away", desc: "Stories from years ago that still show up every time someone searches your name, and stall deal conversations.", link: "/solutions/paparazzi-tabloid-content" },
  { title: "Cancel culture and viral pile-ons", desc: "A single post becomes a hashtag, then a news article, then a lasting Google result. The window to answer is short.", link: "/solutions/cancel-culture-reputation-repair" },
  { title: "False allegations and defamation", desc: "Wrong content that looks credible: blog posts, Reddit threads, anonymous accusations. Some of it has a legal remedy.", link: "/solutions/defamation-fake-news-removal" },
  { title: "Leaked private content", desc: "Messages, photos or videos shared without consent. Platforms and Google have removal routes for much of this.", link: "/solutions/leaked-content-removal" },
  { title: "Old arrest and court records", desc: "Dismissed or decades-old cases that rank as if they happened last week.", link: "/solutions/old-arrest-records-online" },
  { title: "Recovering after a scandal", desc: "The news has moved on, your search results have not.", link: "/solutions/scandal-recovery" },
  { title: "Wikipedia errors and vandalism", desc: "Unsourced claims there flow into Knowledge Panels and AI answers.", link: "/services/wikipedia-for-celebrities" },
  { title: "AI assistants repeating old controversies", desc: "ChatGPT, Gemini and Perplexity tell one story, and there is no page two.", link: "/services/ai-search-reputation" },
];

const ProblemsSection = () => (
  <section className="py-[clamp(56px,7vw,100px)] bg-background" aria-labelledby="problems-title">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.7fr] gap-10 lg:gap-16">
      <div className="lg:sticky lg:top-28 self-start">
        <h2 id="problems-title" className="section-title">What are you dealing with?</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">Pick the closest one. Each page explains what can be removed, what can only be outranked and what to do first.</p>
        <Link to="/solutions" className="text-link inline-block mt-5">All reputation problems we work on</Link>
        <div className="mt-8 hidden lg:block max-w-[19rem] on-light"><CtaPair label="Ask about my case" stack /></div>
      </div>
      <ul className="border-t border-border">
        {problems.map((p) => (
          <li key={p.title} className="border-b border-border">
            <Link to={p.link} className="group grid sm:grid-cols-[1fr_1.25fr] gap-x-8 gap-y-1 py-5">
              <h3 className="font-display text-2xl font-semibold leading-tight group-hover:text-gold">{p.title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{p.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProblemsSection;
