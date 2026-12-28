import { Link } from "react-router-dom";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-28 lg:pb-12" role="contentinfo">
      <div className="wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-16">
          <div>
            <Link to="/"><Logo light /></Link>
            <p className="text-[15px] py-0.5 text-primary-foreground/80 leading-relaxed mt-4 mb-6">
              Specialist <Link to="/services" className="text-link">online reputation management services</Link> for celebrities, athletes, executives, entrepreneurs and businesses. Serving the <strong className="text-primary-foreground/80">United States</strong> and international clients.
            </p>
            <address className="not-italic flex flex-col gap-2">
              <a href="tel:+16462224346" className="flex items-center gap-2.5 text-[15px] text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">
                (646) 222-4346
              </a>
              <a href="mailto:contact@celebrity-reputation-management.com" className="flex items-center gap-2.5 text-[15px] text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">
                contact@celebrity-reputation-management.com
              </a>
            </address>
          </div>

          <nav aria-label="Reputation management services">
            <div className="text-[17px] font-bold mb-4">Services</div>
            <div className="flex flex-col gap-2.5">
              <Link to="/services/negative-search-results" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Negative Search Result Suppression</Link>
              <Link to="/services/google-results-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Google Content Removal</Link>
              <Link to="/services/celebrity-crisis-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Celebrity Crisis Management</Link>
              <Link to="/services/wikipedia-for-celebrities" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Wikipedia Page Management</Link>
              <Link to="/services/knowledge-panel-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Knowledge Panel Optimization</Link>
              <Link to="/services/ai-search-reputation" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">AI Search Reputation (GEO)</Link>
              <Link to="/services/social-media-reputation" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Social Media Reputation Defense</Link>
              <Link to="/services/review-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Review & Rating Management</Link>
              <Link to="/services/reputation-protection" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Reputation Monitoring & Protection</Link>
              <Link to="/services/google-review-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Google Review Removal Service</Link>
            </div>
          </nav>

          <nav aria-label="Client industries and reputation solutions">
            <div className="text-[17px] font-bold mb-4">Who We Serve</div>
            <div className="flex flex-col gap-2.5 mb-6">
              <Link to="/who-we-serve/actors-entertainers" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Actors & Entertainers</Link>
              <Link to="/who-we-serve/musicians-artists" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Musicians & Recording Artists</Link>
              <Link to="/who-we-serve/athletes-sports-stars" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Athletes & Sports Stars</Link>
              <Link to="/who-we-serve/influencers-content-creators" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Influencers & Content Creators</Link>
              <Link to="/who-we-serve/executives-ceos" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">CEOs & High-Profile Executives</Link>
              <Link to="/who-we-serve/politicians-public-officials" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Politicians & Public Officials</Link>
            </div>
            <div className="text-[17px] font-bold mb-4">Solutions</div>
            <div className="flex flex-col gap-2.5">
              <Link to="/solutions/cancel-culture-reputation-repair" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Cancel Culture Reputation Repair</Link>
              <Link to="/solutions/defamation-fake-news-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Defamation & Fake News Removal</Link>
              <Link to="/solutions/scandal-recovery" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Scandal Recovery</Link>
              <Link to="/solutions/leaked-content-removal" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Leaked Content Removal</Link>
            </div>
          </nav>

          <nav aria-label="Resources and company information">
            <div className="text-[17px] font-bold mb-4">Resources</div>
            <div className="flex flex-col gap-2.5">
              <Link to="/blog/what-is-celebrity-reputation-management" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Celebrity Reputation Guide</Link>
              <Link to="/blog/first-48-hours-celebrity-crisis" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Crisis Management Checklist</Link>
              <Link to="/resources" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Frequently Asked Questions</Link>
              <Link to="/blog" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">All guides</Link>
              <Link to="/about" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">About the Agency</Link>
              <Link to="/wikipedia-policy" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Wikipedia Disclosure Policy</Link>
              <Link to="/reviews" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Reviews and Evidence</Link>
              <Link to="/solutions" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Reputation Solutions</Link>
              <Link to="/contact" className="text-[15px] py-0.5 text-primary-foreground/80 hover:text-white hover:underline underline-offset-4">Contact Us</Link>
              <Link to="/free-consultation" className="text-[15px] py-0.5 font-semibold underline underline-offset-4">Free Reputation Audit</Link>
            </div>
          </nav>
        </div>

        <div className="pt-8 border-t border-border flex items-center justify-between flex-wrap gap-4">
          <div className="text-[15px] text-primary-foreground/85">
            © {new Date().getFullYear()} Celebrity Reputation Management Agency. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/privacy-policy" className="text-[15px] text-primary-foreground/85 hover:text-primary-foreground/75">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-[15px] text-primary-foreground/85 hover:text-primary-foreground/75">Terms of Service</Link>
            <button type="button" data-cookie-settings className="text-[15px] text-primary-foreground/85 hover:text-primary-foreground/75">Cookie settings</button>
          </div>
        </div>

        <p className="text-[15px] text-primary-foreground/70 mt-4 leading-relaxed">
          Disclaimer: Past results do not guarantee future outcomes. This website is not legal advice.
        </p>

      </div>
    </footer>
  );
};

export default Footer;
