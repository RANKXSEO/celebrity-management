import { Link } from "react-router-dom";

const posts = [
  { slug: "what-is-celebrity-reputation-management", title: "What celebrity reputation management is, and what it is not" },
  { slug: "what-chatgpt-says-about-you", title: "What does ChatGPT say about you?" },
  { slug: "how-to-get-wikipedia-page", title: "What it takes to get a Wikipedia page" },
  { slug: "how-to-remove-negative-articles-from-google", title: "Every way to get a negative article off Google" },
  { slug: "how-to-choose-a-reputation-management-company", title: "How to choose a reputation company, with the red flags" },
];

const BlogPreview = () => (
  <section id="blog" className="band bg-card" aria-labelledby="guides-title">
    <div className="wrap">
      <h2 id="guides-title" className="section-title">Read before you hire anyone</h2>
      <div className="mt-10 grid lg:grid-cols-2 gap-x-14 gap-y-10">
        <Link to="/blog/will-smith-oscars-slap-crisis-management-case-study" className="group block">
          <img src="/images/blog/stage-microphone-1280.webp" srcSet="/images/blog/stage-microphone-640.webp 640w, /images/blog/stage-microphone-1280.webp 1280w" sizes="(min-width: 1024px) 560px, 92vw" width={1280} height={720} loading="lazy" alt="Single microphone on an empty stage" className="w-full" />
          <h3 className="mt-5 text-[1.6rem] leading-tight underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-accent">The Oscars slap: what the order of the apologies did</h3>
        </Link>
        <ul>
          {posts.map((p) => (
            <li key={p.slug} className="border-t border-border last:border-b">
              <Link to={`/blog/${p.slug}`} className="group block py-[1.1rem]"><h3 className="text-[1.2rem] leading-snug underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-accent">{p.title}</h3></Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-10 text-lg"><Link to="/blog" className="text-link">All guides by topic</Link></p>
    </div>
  </section>
);

export default BlogPreview;
