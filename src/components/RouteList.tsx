import { Link } from "react-router-dom";
import { routes } from "@/data/routes";

/** All services, grouped by route. */
const RouteList = ({ heading: H = "h3" }: { heading?: "h2" | "h3" }) => (
  <>
    {routes.map((r) => (
      <section key={r.id} id={r.id} aria-labelledby={`${r.id}-title`} className="border-t-2 border-foreground py-10 lg:py-12 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] gap-x-16 gap-y-7 scroll-mt-24">
        <div>
          <H id={`${r.id}-title`} className="text-[clamp(1.6rem,2.6vw,2.1rem)]">{r.name}</H>
          <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground max-w-[26rem]">{r.text}</p>
          <p className="mt-4 text-[15px]"><span className="text-muted-foreground">Who decides:</span> <strong className="font-semibold">{r.decides}</strong></p>
        </div>
        <ul className="sm:columns-2 gap-x-10">
          {r.services.map((s) => (
            <li key={s.slug} className="break-inside-avoid pb-5">
              <Link to={`/services/${s.slug}`} className="text-link text-[17px] font-semibold">{s.name}</Link>
              <p className="mt-0.5 text-[15px] leading-snug text-muted-foreground">{s.note}</p>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </>
);

export default RouteList;
