import CtaPair from "./CtaPair";

/** Closing band used at the end of every long page. */
const CtaBanner = ({ title = "Find out what people see when they search your name", text = "The audit is free. You get a clear view of what is ranking, what can be fixed and what a realistic timeline looks like.", label }: { title?: string; text?: string; label?: string }) => (
  <section className="bg-primary px-6 py-[clamp(44px,6vw,72px)]" aria-label="Free reputation audit">
    <div className="max-w-[720px] mx-auto text-center">
      <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] text-primary-foreground font-semibold leading-tight">{title}</h2>
      <p className="mt-3 mb-7 text-lg leading-relaxed text-primary-foreground/80">{text}</p>
      <CtaPair center label={label} />
      <p className="mt-5 text-[15px] text-primary-foreground/75">Confidential. No obligation. NDA available.</p>
    </div>
  </section>
);

export default CtaBanner;
