import { Link } from "react-router-dom";

const Crumbs = ({ hub, label, here }: { hub: string; label: string; here: string }) => (
  <nav aria-label="Breadcrumb" className="mb-5">
    <ol className="flex flex-wrap items-center gap-x-2 text-sm text-primary-foreground/75">
      <li><Link to="/" className="inline-block py-1 hover:text-gold-light">Home</Link></li>
      <li aria-hidden="true">/</li>
      <li><Link to={hub} className="inline-block py-1 hover:text-gold-light">{label}</Link></li>
      <li aria-hidden="true">/</li>
      <li aria-current="page" className="py-1 text-primary-foreground">{here}</li>
    </ol>
  </nav>
);

export default Crumbs;
