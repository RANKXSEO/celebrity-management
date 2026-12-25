import SmartLink from "@/components/SmartLink";
import { anchorMap } from "@/data/anchorMap";

/**
 * Reverse-silo bridges between the 4 top hubs.
 * Renders on each hub page to pass equity sideways between siblings
 * with rotated, keyword-varied anchors instead of repeating the same
 * bolded phrase site-wide.
 */
interface HubCrossLinksProps {
  /** Current hub path — excluded from the render. */
  current: string;
}

const HUBS = ["/services", "/solutions", "/who-we-serve", "/blog"];

const HUB_BLURBS: Record<string, string> = {
  "/services": "Sorted by what each one does to a page: take down, correct, outrank, respond.",
  "/solutions": "Start from the problem: leaks, false claims, old arrests, a scandal that will not fade.",
  "/who-we-serve": "What matters for actors, musicians, athletes, creators, executives and politicians.",
  "/blog": "Guides with links to the policies and primary sources behind them.",
};

const HubCrossLinks = ({ current }: HubCrossLinksProps) => {
  const siblings = HUBS.filter((h) => h !== current && anchorMap[h]);

  return (
    <section aria-label="Explore related hubs" className="mt-16 grid md:grid-cols-3 gap-x-10">
      {siblings.map((path) => (
        <div key={path} className="link-list border-t border-border py-6">
          <SmartLink to={path} role="exact" className="text-link text-xl font-bold" />
          <p className="mt-1 leading-relaxed text-muted-foreground">{HUB_BLURBS[path]}</p>
        </div>
      ))}
    </section>
  );
};

export default HubCrossLinks;
