import { Link } from "react-router-dom";
import { useMemo } from "react";
import PageLayout from "@/components/PageLayout";
import ContactForm from "@/components/ContactForm";
import AuditSteps from "@/components/AuditSteps";
import { EMAIL, PHONE, TEL } from "@/lib/site";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";

const ContactPage = () => {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "name": "Contact Celebrity Reputation Management",
        "url": `${BASE_URL}/contact`,
        "isPartOf": { "@id": `${BASE_URL}/#website` },
      },
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        "name": "Celebrity Reputation Management",
        "url": BASE_URL,
        "telephone": "+1-646-222-4346",
        "email": "contact@celebrity-reputation-management.com",
        "contactPoint": [{
          "@type": "ContactPoint",
          "telephone": "+1-646-222-4346",
          "contactType": "Crisis line",
          "email": "contact@celebrity-reputation-management.com",
          "availableLanguage": ["English"],
          "areaServed": ["US", "GB", "EU", "Worldwide"],
        }],
      },
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": `${BASE_URL}/contact` },
      ]},
    ],
  }), []);

  usePageSEO({
    title: "Contact Us | Crisis Line (646) 222-4346",
    description: "Call (646) 222-4346 or send a confidential request. Tell us what people find when they search your name. NDA available before you share details.",
    jsonLd,
  });
  return (
    <PageLayout>
      <section className="bg-primary pt-[118px] pb-[clamp(40px,5vw,64px)]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="page-title">Contact us in confidence</h1>
          <p className="mt-4 text-lg leading-relaxed text-primary-foreground/85 max-w-[60ch]">For something that is happening now, call. For everything else, write. A manager, lawyer or family member can contact us for you.</p>
          <dl className="mt-8 grid md:grid-cols-[auto_1fr] gap-px max-w-[860px] bg-primary-foreground/20">
            <div className="bg-primary pr-8 py-2"><dt className="text-primary-foreground/75">Crisis line</dt><dd><a href={TEL} className="font-display text-3xl font-semibold text-gold-light">{PHONE}</a></dd></div>
            <div className="bg-primary md:pl-8 py-2"><dt className="text-primary-foreground/75">Email</dt><dd><a href={`mailto:${EMAIL}`} className="inline-block py-1.5 text-gold-light underline break-words">{EMAIL.split("@")[0]}@<wbr />{EMAIL.split("@")[1]}</a></dd></div>
          </dl>
        </div>
      </section>
      <section className="py-[clamp(48px,6vw,80px)] bg-background">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-16">
          <div>
            <h2 className="section-title">What happens next</h2>
            <AuditSteps />
            <h3 className="mt-10 font-display text-2xl font-semibold">Before you write</h3>
            <ul className="mt-3 space-y-1">
              <li><Link to="/about" className="text-link inline-block py-1">How we work and what we do not promise</Link></li>
              <li><Link to="/blog/celebrity-reputation-management-cost" className="text-link inline-block py-1">What reputation management costs</Link></li>
              <li><Link to="/blog/first-48-hours-celebrity-crisis" className="text-link inline-block py-1">What to do in the first 48 hours</Link></li>
              <li><Link to="/services" className="text-link inline-block py-1">All services</Link></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactPage;
