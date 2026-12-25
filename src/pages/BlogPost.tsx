import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import PageLayout from "@/components/PageLayout";
import ContentRenderer from "@/components/ContentRenderer";
import TableOfContents from "@/components/TableOfContents";
import AuthorByline, { DEFAULT_AUTHOR, DEFAULT_UPDATED } from "@/components/AuthorByline";
import KeyTakeaways from "@/components/KeyTakeaways";
import { blogPosts } from "@/pages/BlogHub";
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

  if (!post) return <PageLayout><div className="pt-32 pb-20 text-center"><h1 className="font-display text-3xl">Post not found</h1><Link to="/blog" className="text-gold mt-4 inline-block">← Back to blog</Link></div></PageLayout>;

  const related = neighbours(blogPosts.filter((p) => p.tag === post.tag), post.slug);

  return (
    <PageLayout>
      <article>
        <section className="bg-primary pt-[118px] pb-[clamp(40px,5vw,60px)]">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 lg:px-8">
            <Crumbs hub="/blog" label="Guides" here={headline ?? post.title} />
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[13px] font-bold tracking-[0.1em] text-gold bg-gold/10 px-2 py-0.5 rounded-full">{post.tag}</span>
              <span className="text-[13px] text-primary-foreground/70">{post.date} · {post.read}</span>
            </div>
            <h1 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-primary-foreground font-bold leading-tight">{headline}</h1>
          </div>
        </section>

        <section className="py-[clamp(40px,5vw,60px)] bg-background">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 lg:px-8">

            {post.image && (
              <figure className="mb-8">
                <img
                  src={`${post.image}-1280.webp`}
                  srcSet={`${post.image}-640.webp 640w, ${post.image}-1280.webp 1280w`}
                  alt={post.imageAlt || post.title}
                  width={1280}
                  height={720}
                  sizes="(min-width: 760px) 656px, 92vw" {...{ fetchpriority: "high" }} className="w-full"
                />
              </figure>
            )}

            {content ? (
              <>
                <AuthorByline published={post.date} updated={content.updated ?? new Date(post.date + " UTC").toISOString().slice(0, 10)} />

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
                      <aside className="border-l-4 border-gold bg-card px-6 py-5 mb-10">
                        <p className="font-semibold text-lg">Want to know which of this applies to you?</p>
                        <p className="mt-1 mb-4 text-muted-foreground">We check your search results, Wikipedia and AI answers for free.</p>
                        <Link to="/free-consultation" className="btn btn-gold">Get my free audit</Link>
                      </aside>
                    )}
                    <h2 id={slugifyHeading(sec.heading)} className="font-display text-[clamp(1.4rem,2.5vw,1.875rem)] mb-4 scroll-mt-24">{sec.heading}</h2>
                    {sec.body.split('\n\n').map((para, j) => (
                      <ContentRenderer key={j} content={para} className="text-muted-foreground text-base leading-relaxed mb-4 font-body" />
                    ))}
                  </div>
                ))}

                {content.faqs && content.faqs.length > 0 && (
                  <div className="bg-card border border-border rounded-sm p-6 mb-10">
                    <h2 id={slugifyHeading("Frequently Asked Questions")} className="font-display text-xl font-bold mb-4 scroll-mt-24">Frequently Asked Questions</h2>
                    <Faq items={content.faqs} />
                  </div>
                )}

                {content.relatedServiceSlugs.length > 0 && (
                  <RelatedLinks
                    title="Related Services"
                    siblings={content.relatedServiceSlugs.map((s) => `/services/${s}`)}
                    hubUp={{ to: "/services" }}
                  />
                )}

                {(() => {
                  const placement = clusterFor(`/blog/${slug}`);
                  if (!placement) return null;
                  return (
                    <section aria-label="Topic cluster" className="bg-card border border-border rounded-sm p-6 mb-10">
                      <h2 className="font-display text-lg font-bold mb-1">
                        {placement.isPillar
                          ? `More in this cluster: ${placement.cluster.label}`
                          : `Part of our ${placement.cluster.label} cluster`}
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4">
                        {placement.isPillar
                          ? "Supporting guides that go deeper on each part of this topic."
                          : "Start with the main guide, then read the companion pieces."}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                        {placement.links.map((path) => (
                          <li key={path}>
                            <SmartLink
                              to={path}
                              
                              className="text-sm text-gold hover:text-gold-light font-medium"
                              
                            >
                              {anchorMap[path]
                                ? undefined
                                : blogPosts.find((p) => `/blog/${p.slug}` === path)?.title ?? path}
                            </SmartLink>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })()}

                <RelatedLinks
                  title="Continue With Our Pillar Guides"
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
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed text-base mb-6">
                  This is a comprehensive guide from the reputation management experts at Celebrity Reputation Management Agency. For personalised advice about your specific situation, <Link to="/free-consultation" className="text-link">request a free, confidential reputation audit</Link>.
                </p>
                <div className="bg-card border border-border rounded-sm p-6 mb-8">
                  <h3 className="font-display text-xl font-bold mb-3">Key Takeaways</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2"><span className="text-gold">✓</span> Practical steps with links to the primary sources</li>
                    <li className="flex items-start gap-2"><span className="text-gold">✓</span> Actionable strategies you can implement immediately</li>
                    <li className="flex items-start gap-2"><span className="text-gold">✓</span> Real-world examples from anonymised client campaigns</li>
                  </ul>
                </div>
                <p className="text-muted-foreground leading-relaxed text-base mb-6">
                  Explore our <Link to="/services" className="text-link">celebrity reputation management services</Link>, learn about <Link to="/who-we-serve" className="text-link">who we serve</Link>, or browse our <Link to="/solutions" className="text-link">solutions for specific reputation problems</Link>.
                </p>
              </div>
            )}

            {/* Related articles */}
            {related.length > 0 && (
              <div className="mt-12">
                <h3 className="font-display text-xl font-bold mb-4">Related Articles</h3>
                <div className="space-y-3">
                  {related.map((rp) => (
                    <Link key={rp.slug} to={`/blog/${rp.slug}`} className="block bg-card border border-border rounded-sm p-4 group">
                      <span className="text-[13px] font-bold tracking-[0.1em] text-gold bg-gold/10 px-2 py-0.5 rounded-full">{rp.tag}</span>
                      <h4 className="font-body text-[15px] font-bold text-foreground group-hover:text-gold mt-2">{rp.title}</h4>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>
      </article>
      <CtaBanner title="Need help with your own case?" text="Send us the links. You get a free, confidential audit that says where you stand and what is realistic." />
    </PageLayout>
  );
};

export default BlogPost;
