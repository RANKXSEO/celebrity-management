import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { PHONE, TEL } from "@/lib/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Review removal", href: "/services/google-review-removal", wide: true },
  { label: "Problems we solve", href: "/solutions" },
  { label: "Who we serve", href: "/who-we-serve" },
  { label: "Guides", href: "/blog" },
  { label: "About", href: "/about" },
];

/** The phone menu is opened by src/site.ts through data-menu. */
const Navbar = () => {
  const { pathname } = useLocation();
  const current = (href: string) => (pathname === href ? ({ "aria-current": "page" } as const) : {});
  return (
    <header className="site-head fixed inset-x-0 top-0 z-50 bg-white border-b border-border">
      <div className="wrap flex items-center justify-between gap-6 h-[72px]">
        <Link to="/" className="flex-shrink-0" aria-label="Celebrity Reputation Management Agency, home"><Logo /></Link>
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map((l) => (
            <Link key={l.href} to={l.href} {...current(l.href)} className={`nav-link whitespace-nowrap py-2 text-[15px] text-foreground hover:text-accent ${l.wide ? "hidden xl:block" : ""}`}>{l.label}</Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-5 flex-shrink-0">
          <a href={TEL} className="hidden xl:block whitespace-nowrap text-[15px] font-semibold hover:text-accent">{PHONE}</a>
          <Link to="/free-consultation" className="btn btn-main btn-small">Free audit</Link>
        </div>
        <button type="button" data-menu aria-expanded="false" aria-controls="phone-menu" className="lg:hidden -mr-2 px-2 min-h-[48px] font-semibold">Menu</button>
      </div>
      <nav id="phone-menu" aria-label="Phone navigation" hidden className="lg:hidden bg-white border-t border-border px-5 sm:px-8 pb-6 max-h-[calc(100dvh-72px)] overflow-y-auto">
        {[...links, { label: "Questions and answers", href: "/resources" }, { label: "Contact", href: "/contact" }].map((l) => (
          <Link key={l.href} to={l.href} {...current(l.href)} className="flex items-center min-h-[52px] text-lg font-medium border-b border-border">{l.label}</Link>
        ))}
        <a href={TEL} className="btn btn-line w-full mt-5">Call {PHONE}</a>
      </nav>
    </header>
  );
};

export default Navbar;
