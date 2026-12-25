import LinkRow from "@/components/LinkRow";
import SmartLink from "@/components/SmartLink";

interface RelatedLinksProps {
  title: string;
  /** Same-silo siblings — receive the strongest anchor variants. */
  siblings: string[];
  /** One link UP to the parent hub (reverse-silo equity flow). */
  hubUp?: { to: string; label?: string };
  /** Optional cross-silo bridges — kept small on purpose. Max 2. */
  bridges?: string[];
  className?: string;
}

/**
 * Reverse-silo related-links block.
 *
 * Link equity flow:
 *   spoke -> 2–3 same-silo siblings (strongest signal)
 *   spoke -> 1 hub (equity up)
 *   spoke -> up to 2 cross-silo bridges (contextual only)
 *
 * Deliberately does NOT dump the full list of every service/solution/
 * audience the way the old cross-hub blocks did — that flat pattern
 * dilutes PageRank across every page equally.
 */
const RelatedLinks = ({
  title,
  siblings,
  hubUp,
  bridges = [],
  className = "",
}: RelatedLinksProps) => {
  return (
    <LinkRow title={title} className={className}>
      {[...siblings.slice(0, 3), ...bridges.slice(0, 2)].map((path) => (
        <li key={path}><SmartLink to={path} className="text-link" /></li>
      ))}
      {hubUp && <li><SmartLink to={hubUp.to} className="text-link font-semibold">{hubUp.label}</SmartLink></li>}
    </LinkRow>
  );
};

export default RelatedLinks;
