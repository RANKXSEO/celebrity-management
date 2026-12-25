import CtaPair from "./CtaPair";

/** Closing band used at the end of every long page. */
const CtaBanner = ({ title = "Find out what people see when they search your name", text = "The audit is free. You get a clear view of what is ranking, what can be fixed and what a realistic timeline looks like.", label }: { title?: string; text?: string; label?: string }) => (
  <section className="bg-primary" aria-label="Free reputation audit">
    <div className="wrap py-[clamp(52px,7vw,96px)] grid lg:grid-cols-[1.3fr_1fr] gap-x-16 gap-y-8 items-end">
      <div>
        <h2 className="section-title">{title}</h2>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground max-w-[36em]">{text}</p>
      </div>
      <div>
        <CtaPair label={label} stack />
        <p className="mt-4 text-[15px] text-muted-foreground">Confidential, no obligation, NDA available.</p>
      </div>
    </div>
  </section>
);

export default CtaBanner;
