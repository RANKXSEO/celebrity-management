import CtaPair from "./CtaPair";

/** What a name search can look like, and which route each kind of result takes. Shown as an example, not as a client result. */
const results = [
  { source: "Tabloid", title: "Old story about [your name], repeated for years", route: "Outrank", why: "Lawful reporting stays online. Better pages compete with it." },
  { source: "People-search site", title: "[Your name]: home address, phone, relatives", route: "Remove", why: "Opt-out at the source, privacy report to Google." },
  { source: "Wikipedia", title: "[Your name], with an unsourced claim", route: "Correct", why: "Disclosed request with independent sources." },
  { source: "AI answer", title: "“[Your name] is best known for the controversy…”", route: "Fix the source", why: "Models repeat what they cite, so we start there." },
];

const HeroSection = () => (
  <section className="bg-primary pt-[70px]" aria-label="Introduction">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
      <div>
        <h1 className="font-display text-primary-foreground font-medium text-[clamp(2.6rem,5.6vw,4.6rem)] leading-[0.98]">
          Celebrity reputation management for public figures
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-primary-foreground/85 max-w-[36rem]">
          People search your name before they cast you, sign you or invest in you. We find out what they see, remove what qualifies for removal, correct what is wrong and build pages that compete with the rest.
        </p>
        <div className="mt-8"><CtaPair /></div>
        <p className="mt-5 text-[15px] text-primary-foreground/75">Free and confidential. NDA available before you share details.</p>
      </div>

      <figure className="record">
        <figcaption className="flex items-baseline justify-between gap-4 pb-3 text-[15px] text-primary-foreground/75">
          <span>What a search for your name can show</span><span>Route</span>
        </figcaption>
        <ol>
          {results.map((r) => (
            <li key={r.source} className="grid grid-cols-[1fr_auto] gap-x-5 border-t border-primary-foreground/20 py-4">
              <div>
                <p className="text-sm text-primary-foreground/70">{r.source}</p>
                <p className="mt-0.5 text-[17px] leading-snug text-primary-foreground">{r.title}</p>
                <p className="mt-1 text-[15px] leading-snug text-primary-foreground/70">{r.why}</p>
              </div>
              <p className="font-display italic text-[1.6rem] leading-tight text-gold-light text-right">{r.route}</p>
            </li>
          ))}
        </ol>
        <p className="border-t border-primary-foreground/20 pt-3 text-sm text-primary-foreground/70">Example results. Google, publishers and editors make the final decision.</p>
      </figure>
    </div>
  </section>
);

export default HeroSection;
