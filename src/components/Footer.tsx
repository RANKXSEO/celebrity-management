import { Link } from "react-router-dom";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-28 lg:pb-10" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-16">
          <div>
            <Link to="/"><Logo /></Link>
            <p className="text-[15px] py-0.5 text-primary-foreground/80 leading-relaxed mt-4 mb-6">
              Specialist <Link to="/services" className="text-link">online reputation management services</Link> for celebrities, athletes, executives, entrepreneurs and businesses. Serving the <strong className="text-primary-foreground/80">United States</strong> and international clients.
            </p>
            <address className="not-italic flex flex-col gap-2">
              <a href="tel:+16462224346" className="flex items-center gap-2.5 text-[13px] text-primary-foreground/80 hover:text-gold-light">
                (646) 222-4346
              </a>
              <a href="mailto:contact@celebrity-reputation-management.com" className="flex items-center gap-2.5 text-[13px] text-primary-foreground/80 hover:text-gold-light">
                contact@celebrity-reputation-management.com
              </a>
            </address>
          </div>

          <nav aria-label="Reputation management services">
            <div className="text-[13px] text-gold font-semibold mb-5">Services</div>
            <div className="flex flex-col gap-2.5">
              <Link to="/services/negative-search-results" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Negative Search Result Suppression</Link>
              <Link to="/services/google-results-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Google Content Removal</Link>
              <Link to="/services/celebrity-crisis-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Celebrity Crisis Management</Link>
              <Link to="/services/wikipedia-for-celebrities" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Wikipedia Page Management</Link>
              <Link to="/services/knowledge-panel-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Knowledge Panel Optimisation</Link>
              <Link to="/services/ai-search-reputation" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">AI Search Reputation (GEO)</Link>
              <Link to="/services/social-media-reputation" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Social Media Reputation Defence</Link>
              <Link to="/services/review-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Review & Rating Management</Link>
              <Link to="/services/reputation-protection" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Reputation Monitoring & Protection</Link>
              <Link to="/services/google-review-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Google Review Removal Service</Link>
            </div>
          </nav>

          <nav aria-label="Client industries and reputation solutions">
            <div className="text-[13px] text-gold font-semibold mb-5">Who We Serve</div>
            <div className="flex flex-col gap-2.5 mb-6">
              <Link to="/who-we-serve/actors-entertainers" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Actors & Entertainers</Link>
              <Link to="/who-we-serve/musicians-artists" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Musicians & Recording Artists</Link>
              <Link to="/who-we-serve/athletes-sports-stars" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Athletes & Sports Stars</Link>
              <Link to="/who-we-serve/influencers-content-creators" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Influencers & Content Creators</Link>
              <Link to="/who-we-serve/executives-ceos" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">CEOs & High-Profile Executives</Link>
              <Link to="/who-we-serve/politicians-public-officials" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Politicians & Public Officials</Link>
            </div>
            <div className="text-[13px] text-gold font-semibold mb-5">Solutions</div>
            <div className="flex flex-col gap-2.5">
              <Link to="/solutions/cancel-culture-reputation-repair" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Cancel Culture Reputation Repair</Link>
              <Link to="/solutions/defamation-fake-news-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Defamation & Fake News Removal</Link>
              <Link to="/solutions/scandal-recovery" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Scandal Recovery</Link>
              <Link to="/solutions/leaked-content-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Leaked Content Removal</Link>
            </div>
          </nav>

          <nav aria-label="Resources and company information">
            <div className="text-[13px] text-gold font-semibold mb-5">Resources</div>
            <div className="flex flex-col gap-2.5">
              <Link to="/blog/what-is-celebrity-reputation-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Celebrity Reputation Guide</Link>
              <Link to="/blog/first-48-hours-celebrity-crisis" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Crisis Management Checklist</Link>
              <Link to="/resources" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Frequently Asked Questions</Link>
              <Link to="/blog" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Expert Blog & Guides</Link>
              <Link to="/about" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">About the Agency</Link>
              <Link to="/wikipedia-policy" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold">Wikipedia Disclosure Policy</Link>
              <Link to="/reviews" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Reviews and Evidence</Link>
              <Link to="/solutions" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Reputation Solutions</Link>
              <Link to="/contact" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-gold-light">Contact Us</Link>
              <Link to="/free-consultation" className="text-sm text-gold hover:text-gold-light font-medium">Free Reputation Audit</Link>
            </div>
          </nav>
        </div>

        <div className="pt-8 border-t border-primary-foreground/[0.06] flex items-center justify-between flex-wrap gap-4">
          <div className="text-[13px] text-primary-foreground/85">
            © {new Date().getFullYear()} Celebrity Reputation Management Agency. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="text-[13px] text-primary-foreground/85 hover:text-primary-foreground/75">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-[13px] text-primary-foreground/85 hover:text-primary-foreground/75">Terms of Service</Link>
          </div>
        </div>

        <p className="text-[13px] text-primary-foreground/70 mt-4 text-center leading-relaxed">
          Disclaimer: Past results do not guarantee future outcomes. This website is not legal advice.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
