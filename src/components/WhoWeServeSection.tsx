import { Link } from "react-router-dom";

const audiences = [
  { to: "/who-we-serve/actors-entertainers", title: "Actors and entertainers", desc: "Casting searches, tabloid archives, set stories" },
  { to: "/who-we-serve/musicians-artists", title: "Musicians", desc: "Tour press, label deals, feuds that stay online" },
  { to: "/who-we-serve/athletes-sports-stars", title: "Athletes", desc: "Endorsements, off-field stories, life after the career" },
  { to: "/who-we-serve/influencers-content-creators", title: "Influencers and creators", desc: "Brand checks, gossip forums, pile-ons" },
  { to: "/who-we-serve/executives-ceos", title: "Executives", desc: "Board checks, and company news under your name" },
  { to: "/who-we-serve/politicians-public-officials", title: "Politicians", desc: "Campaign research, old quotes, local press" },
  { to: "/who-we-serve/reality-tv-personalities", title: "Reality TV personalities", desc: "The edit of you that outlived the show" },
  { to: "/blog/reputation-management-for-high-profile-individuals", title: "Heirs, investors, authors", desc: "Well-known names without a press office" },
];

const WhoWeServeSection = () => (
  <section id="who-we-serve" className="band bg-primary" aria-labelledby="serve-title">
    <div className="wrap grid lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] gap-x-16 gap-y-10">
      <div>
        <h2 id="serve-title" className="section-title">Who is searching you?</h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">A casting director, a sponsor and a board member read the same results differently. Start with your field.</p>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">For companies, start with <Link to="/blog/business-reputation-management-guide" className="text-link">business reputation management</Link>.</p>
      </div>
      <ul>
        {audiences.map((a) => (
          <li key={a.to} className="border-t border-border last:border-b">
            <Link to={a.to} className="group grid sm:grid-cols-[1.15fr_1fr] gap-x-8 items-baseline py-4">
              <h3 className="text-[clamp(1.35rem,2.3vw,1.8rem)] underline decoration-transparent decoration-2 underline-offset-[6px] group-hover:decoration-white">{a.title}</h3>
              <p className="text-muted-foreground">{a.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhoWeServeSection;
