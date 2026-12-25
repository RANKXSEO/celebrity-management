/** The four things that can happen to a page about someone, and the services behind each. Used on the start page and on /services. */
export interface Route { name: string; id: string; text: string; decides: string; services: { slug: string; name: string; note: string }[] }

export const routes: Route[] = [
  {
    name: "Take it down", id: "take-down",
    text: "Content that breaks a law, a platform policy or the site's own rules can be deleted at the source or dropped from Google.",
    decides: "The website, the platform or Google",
    services: [
      { slug: "website-takedown-service", name: "Website takedowns", note: "Copyright, privacy and defamation notices to the site or its host" },
      { slug: "google-results-removal", name: "Google result removal", note: "Policy and legal requests to Google itself" },
      { slug: "news-article-removal", name: "News article removal", note: "Corrections, updates and unpublishing requests to editors" },
      { slug: "google-review-removal", name: "Google review removal", note: "Fake reviews and reviews that break Google's rules" },
      { slug: "people-search-removal", name: "Personal data removal", note: "Home address, phone number and relatives on people-search sites" },
      { slug: "mugshot-removal", name: "Mugshot removal", note: "Arrest photos, including dismissed and expunged cases" },
      { slug: "court-records-removal", name: "Court record removal", note: "Case copies on legal databases and aggregators" },
      { slug: "complaint-site-removal", name: "Complaint site removal", note: "Ripoff Report, PissedConsumer and similar sites" },
      { slug: "youtube-video-removal", name: "YouTube video removal", note: "Defamatory, stolen or privacy-breaking videos" },
    ],
  },
  {
    name: "Correct it", id: "correct",
    text: "Wrong facts travel from one source to the next. We go to the page where the error starts and ask for a sourced correction.",
    decides: "Wikipedia's volunteers, Google or the publisher",
    services: [
      { slug: "wikipedia-for-celebrities", name: "Wikipedia corrections and articles", note: "Always disclosed as paid work, always with independent sources" },
      { slug: "knowledge-panel-management", name: "Google Knowledge Panel", note: "Photo, career facts and profiles in the box beside the results" },
      { slug: "ai-search-reputation", name: "ChatGPT, Gemini and Perplexity answers", note: "What assistants say about you and which sources they repeat" },
    ],
  },
  {
    name: "Outrank it", id: "outrank",
    text: "Accurate reporting usually stays online. Better pages about you can still stand above it when someone searches your name.",
    decides: "Google's ranking systems",
    services: [
      { slug: "negative-search-results", name: "Negative search results", note: "Which results can go and which need competition" },
      { slug: "content-suppression", name: "Content suppression", note: "Profiles, interviews and pages built to rank for your name" },
      { slug: "digital-pr-tier-one-placements", name: "Digital PR", note: "Interviews and stories that editors choose to publish" },
      { slug: "personal-reputation-management", name: "Reputation work for private individuals", note: "One plan for your name, separate from your company" },
    ],
  },
  {
    name: "Respond and keep watch", id: "respond",
    text: "While a story is moving, what you say matters as much as what gets removed. Afterwards, someone should notice the next one early.",
    decides: "You. We prepare, you approve",
    services: [
      { slug: "celebrity-crisis-management", name: "Crisis management", note: "Facts, statement and channels while a story breaks" },
      { slug: "social-media-reputation", name: "Social media defense", note: "Pile-ons, impersonators and coordinated attacks" },
      { slug: "review-management", name: "Review and rating management", note: "IMDb, Google, Glassdoor and other public scores" },
      { slug: "reputation-protection", name: "Reputation monitoring", note: "Alerts for new coverage and data that comes back" },
    ],
  },
];
