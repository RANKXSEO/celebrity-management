import { Link } from "react-router-dom";
import { PHONE, TEL } from "@/lib/site";

const CrisisBand = () => (
  <section className="bg-black text-white relative overflow-hidden" aria-labelledby="crisis-title">
    <img src="/images/blog/press-desk-1280.webp" srcSet="/images/blog/press-desk-640.webp 640w, /images/blog/press-desk-1280.webp 1280w" sizes="(min-width: 1024px) 62vw, 100vw" width={1280} height={720} loading="lazy" alt="Empty witness desk in front of press microphones and cameras" className="w-full lg:absolute lg:right-0 lg:inset-y-0 lg:h-full lg:w-[62%] object-cover" />
    <div className="hidden lg:block absolute inset-y-0 left-[38%] w-[26%] bg-gradient-to-r from-black to-transparent" aria-hidden="true" />
    <div className="wrap relative py-12 lg:py-28">
      <div className="lg:max-w-[27rem]">
        <h2 id="crisis-title" className="section-title">Is it happening right now?</h2>
        <p className="mt-5 text-lg leading-relaxed text-white/85">Save links and screenshots. Do not post, delete or reply yet. Then call.</p>
        <a href={TEL} className="mt-6 inline-block text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold tracking-[-0.03em] underline decoration-2 underline-offset-8 hover:decoration-4">{PHONE}</a>
        <p className="mt-7 text-white/85">Before the call: <Link to="/blog/first-48-hours-celebrity-crisis" className="underline underline-offset-4 hover:decoration-2">what works in the first 48 hours</Link></p>
      </div>
    </div>
  </section>
);

export default CrisisBand;
