import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import usePageSEO from "@/hooks/usePageSEO";
import { PHONE, TEL } from "@/lib/site";

/** Shown when the form is sent without script. */
const ThankYou = () => {
  usePageSEO({ title: "Your Request Was Sent", description: "Your request for a free reputation audit has been sent.", noindex: true });
  return (
    <PageLayout>
      <section className="bg-primary pt-[140px] pb-24">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="page-title">Your request was sent</h1>
          <p className="mt-4 text-lg text-primary-foreground/85">We will read it and reply by email. If something changes in the meantime, call <a href={TEL} className="text-link">{PHONE}</a>.</p>
          <p className="mt-6 text-lg text-primary-foreground/85">Useful until then: <Link to="/blog/first-48-hours-celebrity-crisis" className="text-link">what to do in the first 48 hours</Link>.</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default ThankYou;
