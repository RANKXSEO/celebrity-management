import { Link } from "react-router-dom";
import { PHONE, TEL } from "@/lib/site";

const field = "w-full px-4 py-3 border border-field rounded-[5px] bg-white text-foreground text-base";

/** The one enquiry form. src/site.ts sends it to /api/contact.php; without script the browser posts it directly. */
const ContactForm = ({ id = "enquiry" }: { id?: string }) => (
  <form id={id} data-enquiry action="/api/contact.php" method="post" className="space-y-5 bg-white border border-border rounded-[6px] p-[clamp(20px,4vw,36px)]">
    <div className="grid sm:grid-cols-2 gap-5">
      <label className="block">
        <span className="block font-semibold mb-1.5">Your name</span>
        <input name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
        <span className="block text-sm text-muted-foreground mt-1">A manager or lawyer can write for you.</span>
      </label>
      <label className="block">
        <span className="block font-semibold mb-1.5">Email</span>
        <input name="email" type="email" required maxLength={255} autoComplete="email" inputMode="email" className={field} />
      </label>
    </div>
    <label className="block">
      <span className="block font-semibold mb-1.5">Phone <span className="font-normal text-muted-foreground">(optional)</span></span>
      <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} />
    </label>
    <fieldset>
      <legend className="font-semibold mb-2">How urgent is it?</legend>
      <div className="grid sm:grid-cols-3 gap-2">
        {[["crisis", "Happening now"], ["week", "Within a week"], ["planning", "Planning ahead"]].map(([value, label], i) => (
          <label key={value} className="flex items-center gap-2.5 border border-field rounded-[5px] bg-white px-3.5 py-3 cursor-pointer has-[:checked]:border-accent has-[:checked]:bg-accent-pale">
            <input type="radio" name="urgency" value={value} defaultChecked={i === 1} className="w-4 h-4 accent-[hsl(var(--accent))]" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
    <label className="block">
      <span className="block font-semibold mb-1.5">What do people find when they search the name?</span>
      <textarea name="message" rows={5} required maxLength={4000} className={field} />
      <span className="block text-sm text-muted-foreground mt-1">Links help. Leave out anything you want covered by an NDA first.</span>
    </label>
    <div className="hidden" aria-hidden="true"><label>Company fax<input name="fax" type="text" tabIndex={-1} autoComplete="off" /></label></div>
    <input type="hidden" name="source_page" value="" />
    <button type="submit" className="btn btn-main w-full">Request my free audit</button>
    <p data-status role="status" className="text-base font-semibold empty:hidden" />
    <p className="text-sm text-muted-foreground">
      Free and without obligation. We use your details only to answer you, see the <Link to="/privacy-policy" className="underline">privacy policy</Link>. Urgent? Call <a href={TEL} className="underline whitespace-nowrap">{PHONE}</a>.
    </p>
  </form>
);

export default ContactForm;
