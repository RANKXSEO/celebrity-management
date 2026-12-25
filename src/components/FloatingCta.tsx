import { Link, useLocation } from "react-router-dom";
import { TEL } from "@/lib/site";

/** Fixed bar on phones: call or ask for the audit. Not shown where the form already is. */
const FloatingCta = () => {
  const { pathname } = useLocation();
  if (["/free-consultation", "/contact", "/thank-you"].includes(pathname)) return null;
  return (
    <nav aria-label="Contact" className="phone-bar lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_2fr] bg-primary border-t border-gold/40">
      <a href={TEL} className="flex items-center justify-center min-h-[52px] font-semibold text-primary-foreground">Call</a>
      <Link to="/free-consultation" className="flex items-center justify-center min-h-[52px] font-semibold bg-gold text-primary">Get a free audit</Link>
    </nav>
  );
};

export default FloatingCta;
