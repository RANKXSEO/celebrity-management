import { Link } from "react-router-dom";
import RouteList from "./RouteList";

const ServicesSection = () => (
  <section id="services" className="band" aria-labelledby="services-title">
    <div className="wrap">
      <h2 id="services-title" className="section-title max-w-[20ch]">Celebrity reputation management services</h2>
      <p className="lede mt-5">Four things can happen to a page about you: it comes down, it gets corrected, it gets outranked, or you answer it. Each has its own services, and someone else usually has the last word.</p>
      <div className="mt-14"><RouteList /></div>
      <p className="border-t border-border pt-8 text-lg"><Link to="/services" className="text-link">Compare all services in detail</Link></p>
    </div>
  </section>
);

export default ServicesSection;
