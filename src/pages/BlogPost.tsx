import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import PageLayout from "@/components/PageLayout";
import LinkRow from "@/components/LinkRow";
import ContentRenderer from "@/components/ContentRenderer";
import TableOfContents from "@/components/TableOfContents";
import AuthorByline, { DEFAULT_AUTHOR } from "@/components/AuthorByline";
import KeyTakeaways from "@/components/KeyTakeaways";
import { blogPosts } from "@/data/blogPosts";
import { blogContent } from "@/data/blogContent";
import usePageSEO, { BASE_URL } from "@/hooks/usePageSEO";
import { slugifyHeading } from "@/lib/slugify";
import RelatedLinks from "@/components/RelatedLinks";
import SmartLink from "@/components/SmartLink";
import { neighbours } from "@/lib/site";
import Crumbs from "@/components/Crumbs";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import { clusterFor } from "@/data/blogClusters";
import { anchorMap } from "@/data/anchorMap";
import { cleanDescription } from '@/seo/policy';
import overrides from '@/seo/pageOverrides.json';

/** Pillar guides receive concentrated internal equity from every post. */
const PILLAR_GUIDES = [
  "/blog/online-reputation-management-complete-guide",
  "/blog/business-reputation-management-guide",
  "/blog/executive-reputation-management",
  "/blog/crisis-communication-plan-guide",
  "/blog/remove-personal-information-from-internet",
  "/blog/personal-brand-authority-building",
];


const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const content = slug ? blogContent[slug] : undefined;
  const headline = (overrides as Record<string, { h1?: string }>)[`/blog/${slug}`]?.h1 ?? post?.title;

  const jsonLd = useMemo(() => {
    if (!post) return undefined;
    const graph: Record<string, unknown>[] = [
      {
        "@type": "Article",
        "headline": headline,
        "datePublished": new Date(post.date + " UTC").toISOString().slice(0, 10),
        "dateModified": content?.updated ?? new Date(post.date + " UTC").toISOString().slice(0, 10),
        "author": {
          "@type": "Organization",
          "name": DEFAULT_AUTHOR,
          "url": `${BASE_URL}/about`,
        },
        "publisher": { "@id": `${BASE_URL}/#organization` },
        "url": `${BASE_URL}/blog/${post.slug}`,
        "mainEntityOfPage": `${BASE_URL}/blog/${post.slug}`,
        "articleSection": post.tag,
        ...(post.image ? { "image": `${BASE_URL}${post.image}-1280.webp` } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${BASE_URL}/blog` },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": `${BASE_URL}/blog/${post.slug}` },
        ],
      },
    ];

    // Add FAQPage schema when the blog post has FAQs
    if (content?.faqs && content.faqs.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "mainEntity": content.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
          },
        })),
      });
    }

    return { "@context": "https://schema.org", "@graph": graph };
  }, [post, content, headline]);

  // Strip markdown link syntax from intro for clean meta description
  const rawIntro = content?.intro ?? "";
  const cleanDesc = cleanDescription(rawIntro || post?.title || '');

  usePageSEO({
    title: post ? post.title : "Post Not Found",
    description: cleanDesc,
    type: "article",
    jsonLd,
    noindex: !post || !content,
  });

  if (!post) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Post not found</h1><Link to="/blog" className="text-accent mt-4 inline-block">← Back to blog</Link></div></PageLayout>;

  const related = neighbours(blogPosts.filter((p) => p.tag === post.tag), post.slug);

  return (
    <PageLayout>
      <article>
        <section className="page-head">
          <div className="wrap">
            <Crumbs hub="/blog" label="Guides" here={headline ?? post.title} />
            <h1 className="page-title">{headline}</h1>
            <p className="mt-5 text-muted-foreground">{post.tag}, {post.read} read</p>
          </div>
        </section>

        <section className="band bg-background">
          <div className="wrap article">

            {post.image && (
              <figure className="mb-8">
                <img
                  src={`${post.image}-1280.webp`}
                  srcSet={`${post.image}-640.webp 640w, ${post.image}-1280.webp 1280w`}
                  alt={post.imageAlt || post.title}
                  width={1280}
                  height={720}
                  sizes="(min-width: 760px) 720px, 92vw" {...{ fetchpriority: "high" }} className="w-full"
                />
              </figure>
            )}

            {content ? (
              <>
                <AuthorByline updated={content.updated ?? new Date(post.date + " UTC").toISOString().slice(0, 10)} />

                <ContentRenderer content={content.intro} className="text-muted-foreground leading-relaxed text-[17px] mb-8 font-body" />

                <KeyTakeaways items={content.takeaways} />

                <TableOfContents
                  headings={[
                    ...content.sections.map((s) => s.heading),
                    ...(content.faqs && content.faqs.length > 0 ? ["Frequently Asked Questions"] : []),
                  ]}
                />

                {content.sections.map((sec, i) => (
                  <div key={i} className="mb-10">
                    {i === 2 && (
                      <aside className="bg-card p-6 sm:p-8 mb-10">
                        <p className="font-semibold text-lg">Want to know which of this applies to you?</p>
                        <p className="mt-1 mb-4 text-muted-foreground">We check your search results, Wikipedia and AI answers for free.</p>
                        <Link to="/free-consultation" className="btn btn-main">Get my free audit</Link>
                      </aside>
                    )}
                    <h2 id={slugifyHeading(sec.heading)} className="font-display mb-4 scroll-mt-24">{sec.heading}</h2>
                    {sec.body.split('\n\n').map((para, j) => (
                      <ContentRenderer key={j} content={para} className="text-muted-foreground text-base leading-relaxed mb-4 font-body" />
                    ))}
                  </div>
                ))}

                {content.faqs && content.faqs.length > 0 && (
                  <div className="mb-10">
                    <h2 id={slugifyHeading("Frequently Asked Questions")} className="font-display text-xl font-bold mb-4 scroll-mt-24">Frequently Asked Questions</h2>
                    <Faq items={content.faqs} />
                  </div>
                )}

                {content.relatedServiceSlugs.length > 0 && (
                  <RelatedLinks
                    title="Services for this"
                    siblings={content.relatedServiceSlugs.map((s) => `/services/${s}`)}
                    hubUp={{ to: "/services" }}
                  />
                )}

                {(() => {
                  const placement = clusterFor(`/blog/${slug}`);
                  if (!placement) return null;
                  return (
                    <LinkRow title={`More on ${placement.cluster.label.replace(/^(?!AI)./, (c) => c.toLowerCase())}`}>
                      {placement.links.map((path) => (
                        <li key={path}>
                          <SmartLink to={path} className="text-link">
                            {anchorMap[path] ? undefined : blogPosts.find((p) => `/blog/${p.slug}` === path)?.title ?? path}
                          </SmartLink>
                        </li>
                      ))}
                    </LinkRow>
                  );
                })()}

                <RelatedLinks
                  title="Main guides"
                  siblings={(() => {
                    const pool = PILLAR_GUIDES.filter((p) => p !== `/blog/${slug}`);
                    const offset = (slug?.length ?? 0) % pool.length;
                    return [...pool.slice(offset), ...pool.slice(0, offset)].slice(0, 3);
                  })()}
                  hubUp={{ to: "/blog" }}
                  bridges={["/free-consultation"]}
                />

              </>
            ) : (
              <p className="text-lg">This guide is being revised. <Link to="/blog" className="text-link">See all guides</Link>.</p>
            )}

            {/* Related articles */}
            {related.length > 0 && (
              <LinkRow title="Related articles">
                {related.map((rp) => <li key={rp.slug}><Link to={`/blog/${rp.slug}`} className="text-link">{rp.title.length > 80 ? rp.title.split(": ")[0] : rp.title}</Link></li>)}
              </LinkRow>
            )}

          </div>
        </section>
      </article>
      <CtaBanner title="Need help with your own case?" text="Send us the links. You get a free, confidential audit that says where you stand and what is realistic." />
    </PageLayout>
  );
};

export default BlogPost;
