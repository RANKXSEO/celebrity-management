import PageLayout from "@/components/PageLayout";
import HeroSection from "@/components/HeroSection";
import ProblemsSection from "@/components/ProblemsSection";
import ServicesSection from "@/components/ServicesSection";
import CommitmentsSection from "@/components/CommitmentsSection";
import CrisisBand from "@/components/CrisisBand";
import LimitsSection from "@/components/LimitsSection";
import WhoWeServeSection from "@/components/WhoWeServeSection";
import ProcessSection from "@/components/ProcessSection";
import BlogPreview from "@/components/BlogPreview";
import FaqSection, { faqs } from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import { faqJsonLd } from "@/components/HubIntro";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";

const jsonLd = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebPage", "@id": `${BASE_URL}/#webpage`, "url": `${BASE_URL}/`, "name": "Celebrity Reputation Management for Public Figures", "isPartOf": { "@id": `${BASE_URL}/#website` }, "about": { "@id": `${BASE_URL}/#organization` } },
  faqJsonLd(faqs),
] };

// Order follows the visitor: promise, terms, own problem, emergency, routes, plan, fit, limits, reading, doubts, request.
const Index = () => {
  usePageSEO({
    title: "Celebrity Reputation Management Agency | ORM for Public Figures",
    description: "Reputation management for celebrities, executives and businesses. Content removal, search suppression, digital PR and AI search. Confidential audit.",
    canonical: `${BASE_URL}/`,
    jsonLd,
  });
  return (
    <PageLayout>
      <HeroSection />
      <CommitmentsSection />
      <ProblemsSection />
      <CrisisBand />
      <ServicesSection />
      <ProcessSection />
      <WhoWeServeSection />
      <LimitsSection />
      <BlogPreview />
      <FaqSection />
      <ContactSection />
    </PageLayout>
  );
};

export default Index;
