import { Link } from "react-router-dom";
import { PHONE, TEL } from "@/lib/site";

/** The same two actions everywhere: written request first, phone second. */
const CtaPair = ({ label = "Get a free reputation audit", center = false, stack = false }: { label?: string; center?: boolean; stack?: boolean }) => (
  <div className={`flex flex-col ${stack ? "" : "sm:flex-row"} gap-3 ${center ? "justify-center" : ""}`}>
    <Link to="/free-consultation" className="btn btn-gold">{label}</Link>
    <a href={TEL} className="btn btn-line">Call {PHONE}</a>
  </div>
);

export default CtaPair;
