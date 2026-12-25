import { Link } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import HubIntro, { faqJsonLd } from "@/components/HubIntro";
import HubCrossLinks from "@/components/HubCrossLinks";
import CtaBanner from "@/components/CtaBanner";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";
import { useMemo } from "react";
import { blogPosts } from '@/data/blogPosts';
import { clusters } from '@/data/blogClusters';
import { slugifyHeading } from "@/lib/slugify";


const HUB_FAQS = [
  { q: "How often is the blog updated?", a: "Article dates are displayed on each guide. Platform policies can change; check the linked primary sources before submitting a request." },
  { q: "Who publishes these guides?", a: "The agency publishes these guides under an editorial-team byline. For a named specialist, an interview or a case-specific assessment, contact us. Guides are not a substitute for legal advice." },
  { q: "Where should a first-time reader start?", a: "Start with three cornerstone pieces: [What is celebrity reputation management?](/blog/what-is-celebrity-reputation-management), [How much does it cost?](/blog/celebrity-reputation-management-cost), and [10 warning signs you need a reputation manager](/blog/signs-you-need-reputation-management). Together they cover most of what a new client typically needs to know." },
  { q: "Can I cite these articles in my own reporting?", a: "Yes — every article is written with the expectation that journalists, academics, and other reputation professionals may cite it. We ask only that you link to the original source. For interview requests, use our [contact page](/contact)." },
  { q: "Do you cover AI-search reputation, not just Google?", a: "Extensively. Our AI-search coverage (ChatGPT, Perplexity, Gemini, Claude) has become one of the most-read sections on the blog — see [what ChatGPT says about you](/blog/what-chatgpt-says-about-you) as a starting point." },
];

const HUB_INTRO = `Practical guides to reputation management for public figures, executives, entrepreneurs and businesses. Start with the problem you need to solve: exposed personal data, an inaccurate article, a review attack or a wider search-profile issue.\n\nThe guides distinguish eligible content removal from search suppression, explain platform processes and link to the relevant [services](/services). For a situation requiring a legal judgment, seek qualified counsel before submitting a complaint.`;



/** Guides under their topic, main guide first. Anything without a topic goes to the end. */
const bySlug = (path: string) => blogPosts.find((p) => `/blog/${p.slug}` === path);
const grouped = clusters.map((c) => ({ id: slugifyHeading(c.label), label: c.label, posts: [c.pillar, ...c.spokes].flatMap((p) => bySlug(p) ?? []) }));
const rest = blogPosts.filter((p) => !grouped.some((g) => g.posts.includes(p)));
const topics = rest.length ? [...grouped, { id: "more", label: "More guides", posts: rest }] : grouped;

const BlogHub = () => {
  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "name": "Celebrity Reputation Management Blog & Expert Guides",
        "description": "Expert guides on crisis management, search result suppression, Wikipedia management, and AI search reputation for celebrities and public figures.",
        "url": `${BASE_URL}/blog`,
        "publisher": { "@id": `${BASE_URL}/#organization` },
        "blogPost": blogPosts.slice(0, 12).map((p) => ({
          "@type": "BlogPosting",
          "headline": p.title,
          "url": `${BASE_URL}/blog/${p.slug}`,
          "datePublished": new Date(p.date + " UTC").toISOString().slice(0, 10),
        })),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BASE_URL}/blog` },
        ],
      },
      faqJsonLd(HUB_FAQS),
    ],
  }), []);

  usePageSEO({
    title: `${blogPosts.length}+ Celebrity Reputation Guides & Blog (2026)`,
    description: `Expert guides on celebrity crisis management, negative Google result suppression, Wikipedia management, and AI search reputation. ${blogPosts.length} in-depth articles, updated for 2026.`,
    jsonLd,
  });

  return (
    <PageLayout>
      <section className="page-head">
        <div className="wrap">
          <h1 className="page-title">
            Celebrity Reputation Insights
          </h1>
          <p className="lede">
            Guides on <Link to="/services/celebrity-crisis-management" className="text-link">crisis management</Link>, <Link to="/services/negative-search-results" className="text-link">search result suppression</Link>, <Link to="/services/wikipedia-for-celebrities" className="text-link">Wikipedia management</Link>, and <Link to="/services/ai-search-reputation" className="text-link">AI search reputation</Link>.
          </p>
        </div>
      </section>

      <section className="band bg-background">
        <div className="wrap">
          <HubIntro intro={HUB_INTRO} faqs={HUB_FAQS}>
          <nav aria-label="Topics" className="border-t-2 border-foreground pt-6 pb-14 link-list">
            <h2 className="text-xl mb-3">Topics</h2>
            <ul className="sm:columns-2 lg:columns-3 gap-10">{topics.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-link">{t.label}</a></li>)}</ul>
          </nav>
          {topics.map((t) => (
            <section key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className="border-t-2 border-foreground py-10 grid lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] gap-x-16 gap-y-5 scroll-mt-20">
              <h2 id={`${t.id}-title`} className="text-[clamp(1.5rem,2.3vw,1.9rem)]">{t.label}</h2>
              <ul>
                {t.posts.map((post) => (
                  <li key={post.slug} className="border-b border-border first:[&>a]:pt-1">
                    <Link to={`/blog/${post.slug}`} className="group block py-4">
                      <h3 className="text-[1.2rem] leading-snug underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-accent">{post.title}</h3>
                      <p className="mt-1 text-[15px] text-muted-foreground">{post.date}, {post.read} read</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          </HubIntro>
          <HubCrossLinks current="/blog" />
        </div>
      </section>
      <CtaBanner />
    </PageLayout>
  );
};

export default BlogHub;
