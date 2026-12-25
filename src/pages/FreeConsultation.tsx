import { Link } from "react-router-dom";
import { useMemo } from "react";
import PageLayout from "@/components/PageLayout";
import ContactForm from "@/components/ContactForm";
import AuditSteps from "@/components/AuditSteps";
import Faq from "@/components/Faq";
import { PHONE, TEL } from "@/lib/site";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";

const faqs = [
  { q: "What does the audit cover?", a: "Google results for your name and its variants, your Wikipedia article and Knowledge Panel, AI answers, social profiles and exposed personal data. See [how reputation management works](/blog/what-is-celebrity-reputation-management)." },
  { q: "Is it really free?", a: "Yes. The audit costs nothing and does not commit you to anything. If you want us to do the work, you get a written proposal with scope and price first. Our [cost guide](/blog/celebrity-reputation-management-cost) explains what drives the price." },
  { q: "Who sees what I send?", a: "It is used only to answer your request. If the details are sensitive, ask for an NDA first and leave them out of the form." },
  { q: "Can you promise that a result disappears?", a: "No. Google, publishers, platforms and courts decide on removal, and rankings depend on competing pages. The audit tells you [which route applies](/services/negative-search-results) to each link." },
];

const FreeConsultation = () => {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "name": "Free Celebrity Reputation Audit",
        "url": `${BASE_URL}/free-consultation`,
        "description": "Request a free, confidential reputation audit from Celebrity Reputation Management. NDA available.",
      },
      { "@type": "BreadcrumbList", "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
        { "@type": "ListItem", "position": 2, "name": "Free Consultation", "item": `${BASE_URL}/free-consultation` },
      ]},
    ],
  }), []);

  usePageSEO({
    title: "Free Celebrity Reputation Audit | Confidential",
    description: "Find out what Google, Wikipedia and AI answers say about you, and what can be removed or corrected. Free, confidential, NDA available.",
    jsonLd,
  });
  return (
    <PageLayout>
      <section className="bg-primary pt-[118px] pb-[clamp(48px,6vw,80px)]">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-16 items-start">
          <div>
            <h1 className="page-title">Get your free reputation audit</h1>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/85">Find out what people see when they search your name, and what can be done about it.</p>
            <div className="hidden lg:block"><AuditSteps /></div>
            <p className="mt-8 text-primary-foreground/80">Rather talk? Call <a href={TEL} className="text-link whitespace-nowrap">{PHONE}</a>.</p>
          </div>
          <ContactForm />
          <div className="lg:hidden"><AuditSteps /></div>
        </div>
      </section>
      <section className="py-[clamp(48px,6vw,80px)] bg-background">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-6">Questions before you ask for the audit</h2>
          <Faq items={faqs} />
          <p className="mt-8 text-lg">Read first: <Link to="/services" className="text-link">our services</Link>, <Link to="/who-we-serve" className="text-link">who we work with</Link> and <Link to="/about" className="text-link">how we work</Link>.</p>
        </div>
      </section>
    </PageLayout>
  );
};

export default FreeConsultation;
