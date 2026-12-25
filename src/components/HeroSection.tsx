import CtaPair from "./CtaPair";

/** A search page for a name, marked up like a proof. An illustration, not a client result. */
const HeroSection = () => (
  <section className="bg-card pt-[72px] overflow-hidden" aria-label="Introduction">
    <div className="wrap grid lg:grid-cols-[1.02fr_1fr] gap-x-14 gap-y-12 items-center py-[clamp(44px,6vw,96px)]">
      <div>
        <h1 className="text-[clamp(2.5rem,5.3vw,4.35rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">Celebrity reputation management for public figures</h1>
        <p className="lede mt-6 max-w-[33rem]">Your name gets searched before you are cast, signed or funded. We take down what can come down, correct what is wrong and put accurate pages ahead of the rest.</p>
        <div className="mt-8"><CtaPair /></div>
        <p className="mt-4 text-[15px] text-muted-foreground">Free and confidential. NDA available before you share details.</p>
      </div>

      <figure>
        <div className="proof bg-white rounded-[6px] border border-border px-5 sm:px-7 py-6">
          <p className="flex items-center gap-3 border border-field/60 rounded-full px-4 py-2.5 text-[17px]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="6.5" cy="6.5" r="5" /><path d="m10.5 10.5 4 4" /></svg>
            your name
          </p>
          <ol className="mt-2">
            <li className="py-4 border-b border-border">
              <p className="text-sm text-muted-foreground">people-search site</p>
              <p className="text-[18px] font-semibold leading-snug"><del>Your Name: home address, phone, relatives</del></p>
              <p className="proof-note mt-2">Taken down. Opt-out at the source, then a privacy request to Google.</p>
            </li>
            <li className="py-4 border-b border-border">
              <p className="text-sm text-muted-foreground">encyclopedia</p>
              <p className="text-[18px] font-semibold leading-snug">Your Name, <del>former</del> <ins>current</ins> host and producer</p>
              <p className="proof-note mt-2">Corrected. Disclosed request with an independent source.</p>
            </li>
            <li className="py-4 border-b border-border">
              <p className="text-sm text-muted-foreground">magazine</p>
              <p className="text-[18px] leading-snug"><ins>Interview: Your Name on the new season</ins></p>
              <p className="proof-note mt-2">New. Coverage that an editor chose to publish.</p>
            </li>
            <li className="pt-4">
              <p className="text-sm text-muted-foreground">gossip site</p>
              <p className="text-[18px] font-semibold leading-snug text-muted-foreground">The 2014 story everyone still clicks</p>
              <p className="proof-note mt-2">Still online, because it was accurate. Now further down.</p>
            </li>
          </ol>
        </div>
        <figcaption className="mt-3 text-sm text-muted-foreground">Illustration. Publishers, platforms and Google decide on every request.</figcaption>
      </figure>
    </div>
  </section>
);

export default HeroSection;
