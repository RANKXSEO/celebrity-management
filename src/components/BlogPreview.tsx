import { Link } from "react-router-dom";

const posts = [
  {
    tag: "Crisis Management",
    date: "Feb 10, 2026",
    read: "8 min",
    slug: "first-48-hours-celebrity-crisis",
    title: "What Actually Works in the First 48 Hours of a Celebrity Reputation Crisis",
    desc: "Most people either stay silent too long or say too much too fast. Here is what to do, in order, when the clock is ticking.",
  },
  {
    tag: "AI Search",
    date: "Feb 3, 2026",
    read: "10 min",
    slug: "what-chatgpt-says-about-you",
    title: "What Does ChatGPT Say About You? How AI Is Reshaping Celebrity Reputation Management",
    desc: "Millions of people now ask AI assistants about public figures instead of Googling them. If your web presence skews negative, the AI's answer will too — and you can change it.",
  },
  {
    tag: "Wikipedia",
    date: "Jan 27, 2026",
    read: "11 min",
    slug: "how-to-get-wikipedia-page",
    title: "How to Get a Wikipedia Page as a Public Figure: Notability, Sourcing & Common Mistakes",
    desc: "Most Wikipedia submissions fail because of misunderstood notability requirements. A rejected submission often causes more lasting damage than having no page at all.",
  },
];

const BlogPreview = () => (
  <section id="blog" className="py-[clamp(56px,7vw,100px)] bg-background" aria-labelledby="guides-title">
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="guides-title" className="section-title">Guides to read first</h2>
        <Link to="/blog" className="text-link py-1">All guides</Link>
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article key={post.slug} className="border-t-2 border-primary pt-4">
            <p className="text-sm text-muted-foreground">{post.tag}, {post.read} read</p>
            <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight"><Link to={`/blog/${post.slug}`} className="hover:text-gold">{post.title}</Link></h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{post.desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogPreview;
