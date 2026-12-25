import { Link, useLocation } from 'react-router-dom';
import mapping from '@/seo/workbookLinks.json';
import { servicePages } from '@/data/servicePages';
import { solutionPages } from '@/data/solutionPages';
import { blogContent } from '@/data/blogContent';
import { blogPosts } from '@/data/blogPosts';

const labels: Record<string, string> = { '/': 'Celebrity and personal reputation management', '/free-consultation': 'Confidential reputation audit', '/about/case-studies': 'Our approach and case evidence', '/wikipedia-policy': 'Wikipedia paid-editing disclosure policy' };
const label = (to: string) => labels[to]
  ?? servicePages.find((p) => to === '/services/' + p.slug)?.h1
  ?? solutionPages.find((p) => to === '/solutions/' + p.slug)?.h1
  ?? blogPosts.find((p) => to === '/blog/' + p.slug)?.title
  ?? to;

export default function WorkbookLinks() {
  const { pathname } = useLocation();
  const forward = (mapping as Record<string, string[]>)[pathname] ?? [];
  const reverse = Object.entries(mapping).filter(([, destinations]) => destinations.includes(pathname)).map(([source]) => source);
  const targets = [...new Set([...forward, ...reverse])];
  const valid = targets.filter(to => to !== pathname && (labels[to] || servicePages.some(p => to === '/services/' + p.slug) || solutionPages.some(p => to === '/solutions/' + p.slug) || blogContent[to.replace('/blog/', '')]));
  if (!valid.length) return null;
 return (
    <nav aria-label="Related topic guides" className="border-t border-border">
      <div className="wrap py-14 grid lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] gap-x-16 gap-y-5 link-list">
        <h2 className="text-2xl">Related pages</h2>
        <ul className="sm:columns-2 gap-10">{valid.map((to) => (
          <li key={to} className="break-inside-avoid leading-snug"><Link to={to} className="text-link">{label(to)}</Link></li>
        ))}</ul>
      </div>
    </nav>
  );
}
