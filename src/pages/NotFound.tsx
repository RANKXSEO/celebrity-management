import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import usePageSEO from '@/hooks/usePageSEO';

const NotFound = () => {
  usePageSEO({ title: 'Page Not Found | Celebrity Reputation Management', description: 'This page does not exist. Browse reputation management services or contact our team.', noindex: true });

  return (
    <PageLayout>
      <section className="bg-primary pt-[118px] pb-[clamp(52px,7vw,80px)]">
        <div className="max-w-[640px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-primary-foreground font-bold mb-4">This page does not exist</h1>
          <p className="text-primary-foreground/85 text-lg leading-relaxed mb-8">
            The address may be old or mistyped. Start from one of these pages.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="btn btn-gold">
              Home page
            </Link>
            <Link to="/services" className="btn btn-line">
              Services
            </Link>
            <Link to="/free-consultation" className="btn btn-line">
              Free audit
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default NotFound;
