import { Link } from 'react-router-dom';
// EEAT signal block — author, reviewer, last-updated. Renders on every
// long-form editorial page (services, solutions, audiences, blog posts).

interface Props {
  author?: string;
  reviewedBy?: string;
  reviewerRole?: string;
  updated?: string;
}

const DEFAULT_AUTHOR = "CRM Editorial Team";
const DEFAULT_REVIEWER = "";
const DEFAULT_REVIEWER_ROLE = "";
const DEFAULT_UPDATED = "";

const long = (d: string) => new Date(d + (d.length === 10 ? "T00:00:00Z" : " UTC")).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const AuthorByline = ({
  author = DEFAULT_AUTHOR,
  reviewedBy = DEFAULT_REVIEWER,
  reviewerRole = DEFAULT_REVIEWER_ROLE,
  updated = DEFAULT_UPDATED,
}: Props) => {
  return (
    <p className="mb-8 text-muted-foreground">
      By the <Link to="/about" className="text-link">{author}</Link>
      {updated && <>, updated <time dateTime={updated}>{long(updated)}</time></>}
      {reviewedBy && <>, reviewed by {reviewedBy}{reviewerRole ? `, ${reviewerRole}` : ""}</>}
    </p>
  );
};

export { DEFAULT_AUTHOR, DEFAULT_REVIEWER, DEFAULT_UPDATED };
export default AuthorByline;
