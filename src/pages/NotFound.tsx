import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import usePageSEO from '@/hooks/usePageSEO';

const NotFound = () => {
  usePageSEO({ title: 'Page Not Found | Celebrity Reputation Management', description: 'This page does not exist. Browse reputation management services or contact our team.', noindex: true });

  return (
    <PageLayout>
      <section className="page-head">
        <div className="wrap">
          <h1 className="page-title">This page does not exist</h1>
          <p className="lede">
            The address may be old or mistyped. Start from one of these pages.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/" className="btn btn-main">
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
