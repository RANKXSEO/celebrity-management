import { Navigate, Route, Routes } from "react-router-dom";
import Index from "@/pages/Index";
import ServicesHub from "@/pages/ServicesHub";
import ServicePage from "@/pages/ServicePage";
import SolutionsHub from "@/pages/SolutionsHub";
import SolutionPage from "@/pages/SolutionPage";
import WhoWeServeHub from "@/pages/WhoWeServeHub";
import AudiencePage from "@/pages/AudiencePage";
import AboutPage from "@/pages/AboutPage";
import BlogHub from "@/pages/BlogHub";
import BlogPost from "@/pages/BlogPost";
import ResourcesPage from "@/pages/ResourcesPage";
import ContactPage from "@/pages/ContactPage";
import FreeConsultation from "@/pages/FreeConsultation";
import ThankYou from "@/pages/ThankYou";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import ReviewsPage from "@/pages/ReviewsPage";
import WikipediaPolicy from "@/pages/WikipediaPolicy";
import NotFound from "@/pages/NotFound";

/** Old addresses. The build turns each line into a real 301 rule in .htaccess. */
export const redirects: Record<string, string> = {
  "/about/case-studies": "/reviews",
  "/about/testimonials": "/reviews",
  "/about/ethics-and-process": "/about",
  "/resources/celebrity-reputation-guide": "/blog/what-is-celebrity-reputation-management",
  "/resources/crisis-management-checklist": "/blog/first-48-hours-celebrity-crisis",
  "/resources/faq": "/resources",
  "/who-we-serve/all-public-figures": "/blog/reputation-management-for-high-profile-individuals",
};

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/services" element={<ServicesHub />} />
    <Route path="/services/:slug" element={<ServicePage />} />
    <Route path="/solutions" element={<SolutionsHub />} />
    <Route path="/solutions/:slug" element={<SolutionPage />} />
    <Route path="/who-we-serve" element={<WhoWeServeHub />} />
    <Route path="/who-we-serve/:slug" element={<AudiencePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/blog" element={<BlogHub />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="/resources" element={<ResourcesPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/free-consultation" element={<FreeConsultation />} />
    <Route path="/thank-you" element={<ThankYou />} />
    <Route path="/reviews" element={<ReviewsPage />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/terms-of-service" element={<TermsOfService />} />
    <Route path="/wikipedia-policy" element={<WikipediaPolicy />} />
    {Object.entries(redirects).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
    <Route path="*" element={<NotFound />} />
  </Routes>
);
