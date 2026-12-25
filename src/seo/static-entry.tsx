import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { RenderContext, type CapturedSEO } from "./RenderContext";
import { AppRoutes, redirects } from "../routes";
import { servicePages } from "../data/servicePages";
import { solutionPages } from "../data/solutionPages";
import { audiencePages } from "../data/audiencePages";
import { blogPosts } from "../data/blogPosts";
import { blogContent } from "../data/blogContent";

export { redirects };
export const paths = [
  "/", "/services", ...servicePages.map((p) => `/services/${p.slug}`),
  "/solutions", ...solutionPages.map((p) => `/solutions/${p.slug}`),
  "/who-we-serve", ...audiencePages.map((p) => `/who-we-serve/${p.slug}`),
  "/blog", ...blogPosts.filter((p) => blogContent[p.slug]).map((p) => `/blog/${p.slug}`),
  "/resources", "/about", "/reviews", "/wikipedia-policy", "/free-consultation", "/contact", "/thank-you", "/privacy-policy", "/terms-of-service",
];

export function renderPage(path: string) {
  let seo: CapturedSEO = { title: "", description: "" };
  const html = renderToStaticMarkup(
    <RenderContext.Provider value={(value) => { seo = value; }}><StaticRouter location={path}><AppRoutes /></StaticRouter></RenderContext.Provider>,
  );
  return { html, seo };
}
