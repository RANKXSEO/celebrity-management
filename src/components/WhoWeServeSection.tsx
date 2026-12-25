import { Link } from "react-router-dom";

const audiences = [
  { to: "/who-we-serve/actors-entertainers", title: "Actors & Entertainers", desc: "Film, TV, and stage performers dealing with tabloid persistence, paparazzi, past role controversies, and the long tail of production-related press coverage" },
  { to: "/who-we-serve/musicians-artists", title: "Musicians & Recording Artists", desc: "Managing public image across streaming platforms, music press, social media feuds, and the intense scrutiny that comes with touring and public appearances" },
  { to: "/who-we-serve/athletes-sports-stars", title: "Athletes & Sports Professionals", desc: "On-field and off-field reputation management, endorsement deal protection, post-career narrative control, and the particular challenges of fan culture" },
  { to: "/who-we-serve/influencers-content-creators", title: "Influencers & Content Creators", desc: "Brand deal protection, cancel culture defence, gossip forum takedowns, and managing the gap between your public persona and private life" },
  { to: "/who-we-serve/executives-ceos", title: "CEOs & High-Profile Executives", desc: "Separating personal reputation from corporate brand. Board-level reputation risk management, activist investor campaigns, and media scrutiny during transactions" },
  { to: "/who-we-serve/politicians-public-officials", title: "Politicians & Public Officials", desc: "Opposition research countermeasures, election-cycle reputation defence, and managing media narratives during legislative or policy controversies" },
  { to: "/who-we-serve/reality-tv-personalities", title: "Reality TV Personalities", desc: "The aftermath of production narratives lasts years. We help manage the ongoing public attention, gossip site coverage, and social media commentary" },
  { to: "/blog/reputation-management-for-high-profile-individuals", title: "High-Net-Worth Individuals & Public Figures", desc: "Authors, speakers, philanthropists, heirs, socialites — anyone whose name carries professional and personal value worth protecting" },
];

const WhoWeServeSection = () => (
  <section id="who-we-serve" className="py-[clamp(56px,7vw,100px)] bg-primary" aria-labelledby="serve-title">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="serve-title" className="section-title text-primary-foreground max-w-[24ch]">Reputation management for celebrities and public figures</h2>
      <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80 max-w-[62ch]">
        A casting director, a sponsor and a board member read the same results differently. Choose your field to see which risks matter there. Companies can start with <Link to="/blog/business-reputation-management-guide" className="text-link">business reputation management</Link>.
      </p>
      <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/15 border border-primary-foreground/15">
        {audiences.map((a) => (
          <li key={a.to} className="bg-primary">
            <Link to={a.to} className="group block h-full p-6 hover:bg-navy-mid">
              <h3 className="font-display text-2xl font-semibold leading-tight text-primary-foreground group-hover:text-gold-light">{a.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-primary-foreground/75">{a.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WhoWeServeSection;
