export interface SolutionPageData {
  slug: string;
  title: string;
  h1: string;
  metaDesc: string;
  heroDesc: string;
  sections: { title: string; content: string }[];
  relatedServices: { slug: string; anchor: string }[];
  relatedBlog: { slug: string; anchor: string }[];
}

export const solutionPages: SolutionPageData[] = [
  {
    slug: "cancel-culture-reputation-repair",
    title: "Cancel Culture Reputation Repair for Celebrities",
    h1: "Cancel Culture Reputation Repair",
    metaDesc: "Expert cancel culture recovery for celebrities and public figures. Strategic reputation repair, narrative control, and search result management after being cancelled.",
    heroDesc: "Being 'cancelled' doesn't have to be permanent. We've helped dozens of public figures recover from coordinated cancel campaigns — rebuilding search results, reshaping AI answers, and restoring public perception on their terms.",
    sections: [
      { title: "Why Cancel Culture Creates Lasting Search Damage", content: "Cancel campaigns generate hundreds of articles, social posts, Reddit threads, and forum discussions in a matter of days. These accumulate search authority rapidly — each piece linking to others, building a wall of negative content that dominates your Google results for years without intervention. The news cycle moves on in a week. Google doesn't move on at all. This is the real damage: not the trending hashtag (that fades), but the permanent search result infrastructure it leaves behind. Every journalist, agent, producer, and brand partner who searches your name finds the cancel campaign first. We've written a detailed guide on [how to survive a cancel culture attack](/blog/surviving-cancel-culture) that covers the immediate steps." },
      { title: "Our Cancel Culture Recovery Process", content: "Phase 1 — Narrative Assessment & Damage Mapping (Week 1–2): We audit every negative search result, social media thread, Wikipedia edit, and AI search answer created by the campaign. Phase 2 — Counter-Narrative Development (Week 2–4): We develop a forward-looking narrative that doesn't deny, deflect, or litigate — it reframes. Phase 3 — [Content Suppression Campaign](/services/content-suppression) (Months 1–4): We create and rank high-authority positive content that systematically displaces cancel campaign coverage from page one. Phase 4 — [AI Answer Correction](/services/ai-search-reputation) (Months 2–6): We address AI training sources so ChatGPT, Gemini, and Perplexity tell your complete story. Phase 5 — Ongoing [Reputation Monitoring](/services/reputation-protection) (Ongoing): We watch for anniversary resurgences, new pile-ons, and Wikipedia re-editing attempts." },
      { title: "What Makes Cancel Culture Different From Other Crises", content: "Cancel culture campaigns are structurally different from other reputation crises. They're decentralised — there's no single publisher to negotiate with. They're self-reinforcing — coverage of the cancellation generates more coverage. They're designed to be permanent — the stated goal is career destruction. And they're increasingly AI-amplified — negative content gets ingested by AI models and repeated indefinitely. That's precisely why [AI search reputation management](/services/ai-search-reputation) has become an essential part of every cancel culture recovery. Recovering from cancellation requires a specialised playbook that addresses all of these dynamics simultaneously. If the campaign is still active, start with our [emergency crisis management](/services/celebrity-crisis-management) team." },
      { title: "The Conversation Nobody Is Having: Most Cancellations Fade", content: "Here's what the mob doesn't want you to know: the vast majority of cancellations are recoverable. The public attention span is short. The news cycle is relentless. Most people who were 'cancelled' in 2022 or 2023 are working again — the ones who managed their digital presence correctly. The ones who didn't recover are the ones who either did nothing (hoping it would 'blow over') or responded emotionally (adding fuel to the fire). The ones who worked with professionals recovered. For [actors and entertainers](/who-we-serve/actors-entertainers), [musicians](/who-we-serve/musicians-artists), and [influencers](/who-we-serve/influencers-content-creators), the path back is well-established — if you take it." },
    ],
    relatedServices: [
      { slug: "celebrity-crisis-management", anchor: "emergency crisis management" },
      { slug: "negative-search-results", anchor: "negative search result suppression" },
      { slug: "social-media-reputation", anchor: "social media reputation repair" },
    ],
    relatedBlog: [
      { slug: "surviving-cancel-culture", anchor: "how to survive a cancel culture attack" },
      { slug: "first-48-hours-celebrity-crisis", anchor: "the first 48 hours after a story breaks" },
    ],
  },
  {
    slug: "defamation-fake-news-removal",
    title: "Defamation & Fake News Removal for Celebrities",
    h1: "Remove Defamation & Fake News From Google",
    metaDesc: "Remove defamatory content and fake news from Google search results. Legal removal, DMCA takedowns, and content suppression for celebrities and public figures.",
    heroDesc: "False allegations and fabricated stories don't deserve permanent placement in your Google results. We pursue removal through every legal channel available — and suppress what can't be removed.",
    sections: [
      { title: "Legal Avenues for Content Removal", content: "Defamatory content — false statements of fact that damage your reputation — can be removed through multiple legal channels. Cease-and-desist letters often resolve matters with individual bloggers and smaller publishers. DMCA claims address copyright-infringing material. Court orders compel search engines and publishers to remove content. Google's own content policies cover harassment, doxxing, intimate images, and certain privacy violations. In the UK, defamation law provides particularly strong protections. In the EU, the [Right to Be Forgotten](/blog/right-to-be-forgotten-celebrities) offers additional avenues. We work with specialist media lawyers across all relevant jurisdictions to pursue the most effective route for each piece of content. Our [Google content removal service](/services/google-results-removal) handles the technical execution across all these channels simultaneously." },
      { title: "The Fake News Problem for Public Figures", content: "Fabricated stories spread faster than corrections. A fake news article can rank on page one within hours, picked up and amplified by secondary sites that don't verify sources. By the time a correction is issued, the damage is done — the original fake story has accumulated links, shares, and search authority that the correction will never match. Our approach addresses fake news at every level: pursuing removal of the original source, demanding corrections from republishers, [suppressing what can't be removed](/services/content-suppression), and correcting the [AI training data](/services/ai-search-reputation) that might perpetuate the false narrative indefinitely." },
      { title: "When Defamation Comes From Anonymous Sources", content: "Anonymous blog posts, Reddit accounts, and forum comments are among the most frustrating forms of defamation — you can't negotiate with someone you can't identify. But anonymity isn't absolute. Through legal discovery processes, we can compel platforms to reveal poster identities. Through platform reporting, we can get policy-violating content removed without identifying the poster. Through [suppression campaigns](/services/negative-search-results), we can push anonymous defamation off page one regardless. We pursue all available avenues simultaneously." },
      { title: "Protecting Against Future Defamation", content: "Removal is reactive. Prevention is better. After addressing existing defamation, we establish [monitoring systems](/services/reputation-protection) that detect new false claims within hours of publication — before they can rank, before they can spread, before AI models can ingest them. Early detection means we can demand removal while the content is still fresh and publishers are more cooperative. For [executives and CEOs](/who-we-serve/executives-ceos) whose personal reputation directly impacts business operations, this early-warning system is essential." },
    ],
    relatedServices: [
      { slug: "google-results-removal", anchor: "Google content removal" },
      { slug: "content-suppression", anchor: "strategic content suppression" },
    ],
    relatedBlog: [
      { slug: "right-to-be-forgotten-celebrities", anchor: "Google's Right to Be Forgotten" },
    ],
  },
  {
    slug: "paparazzi-tabloid-content",
    title: "Remove Tabloid & Paparazzi Content From Google",
    h1: "Suppress Tabloid & Paparazzi Content From Search Results",
    metaDesc: "Remove or suppress old tabloid articles, paparazzi content, and gossip from Google search results. Protect your reputation from outdated press coverage.",
    heroDesc: "Old tabloid articles accumulate links and search authority over years, following you into every professional introduction. The Daily Mail article from 2018 doesn't represent you today — but it's the first thing people find. We change that.",
    sections: [
      { title: "Why Tabloid Content Is So Stubbornly Persistent", content: "Tabloid sites like TMZ, Daily Mail, Page Six, The Sun, and Mirror have enormous domain authority — Google's algorithms recognise them as established, frequently-updated news sources with millions of backlinks. An article published in 2016 can still be the top Google result for your name in 2026 — and often is. We've broken down the mechanics in detail in our piece on [why old tabloid articles keep ranking for your name](/blog/old-tabloid-articles-ranking). Unlike a normal news cycle where coverage fades, tabloid articles on high-authority domains become permanent fixtures that only professional [content suppression](/services/content-suppression) can displace." },
      { title: "Our Tabloid Suppression Strategy", content: "Outranking tabloid domains requires a serious, sustained content campaign. We build a portfolio of 15–30 high-authority positive assets: your official website optimised for entity search, verified social profiles across major platforms, earned media placements on domains that rival tabloid authority, [Wikipedia and Wikidata presence](/services/wikipedia-for-celebrities), podcast and interview features, professional directory listings, and guest articles on authoritative industry publications. Each asset is individually optimised to rank for your name and collectively designed to displace tabloid coverage from page one." },
      { title: "The Tabloid-Wikipedia-AI Pipeline", content: "Tabloid articles don't just rank in Google — they feed into other systems. Wikipedia editors cite tabloid coverage as 'reliable sources.' AI assistants like ChatGPT reference tabloid articles when answering questions about you. This creates a pipeline where a single sensationalised tabloid piece propagates across [Wikipedia](/services/wikipedia-for-celebrities), [Knowledge Panels](/services/knowledge-panel-management), and [AI answers](/services/ai-search-reputation), compounding its reach far beyond a single search result. Our suppression strategy addresses this entire pipeline, not just the Google ranking." },
      { title: "Can Tabloid Content Be Removed?", content: "Sometimes. If the article contains provably false statements, privacy violations, or content that the publisher's own editorial standards wouldn't support, we pursue direct removal through publisher complaint channels and legal avenues. UK publications are particularly responsive to privacy complaints under UK GDPR. However, many tabloid articles are factually defensible (if sensationalised), meaning [suppression rather than removal](/services/negative-search-results) is the realistic path. We're always honest about which approach applies. For [actors and entertainers](/who-we-serve/actors-entertainers) and [reality TV personalities](/who-we-serve/reality-tv-personalities), tabloid suppression is often the single most impactful service we provide." },
    ],
    relatedServices: [
      { slug: "negative-search-results", anchor: "negative search result suppression" },
      { slug: "content-suppression", anchor: "content suppression services" },
    ],
    relatedBlog: [
      { slug: "old-tabloid-articles-ranking", anchor: "why old tabloid articles rank for your name" },
    ],
  },
  {
    slug: "old-arrest-records-online",
    title: "Remove Old Arrest Records From Google Search Results",
    h1: "Remove Old Arrest Records From Google",
    metaDesc: "Remove or suppress old arrest records and mugshots from Google search results. Protect your reputation from outdated legal records that no longer reflect who you are.",
    heroDesc: "Old arrest records and mugshots can haunt your search results for decades — even when charges were dropped, cases resolved, or records expunged. We remove what can be removed and suppress what can't.",
    sections: [
      { title: "Why Arrest Records Persist Online", content: "Mugshot sites and court record aggregators are specifically designed to rank in Google — they exploit search interest in people's names and monetise the embarrassment through removal fees. Even when records are legally expunged, these sites often retain content because they operate in jurisdictions with limited enforcement. Some re-publish removed content on mirror sites. For [athletes](/who-we-serve/athletes-sports-stars) and [executives](/who-we-serve/executives-ceos) whose careers depend on clean background checks, the stakes are particularly high." },
      { title: "How We Remove Arrest Records From the Internet", content: "The removal landscape has improved significantly. Over 30 US states now have laws requiring mugshot sites to remove content upon request. Google has updated policies to allow removal in certain circumstances, particularly for expunged or resolved cases. UK and EU data protection regulations provide additional avenues — including the [Right to Be Forgotten](/blog/right-to-be-forgotten-celebrities). We pursue removal through every channel: state law demands, [Google removal requests](/services/google-results-removal), direct site operator contact, hosting provider complaints, and legal action when necessary. For content that can't be removed, we [suppress it off page one](/services/content-suppression) through strategic content campaigns." },
      { title: "The Compound Impact of Arrest Records", content: "An old arrest record doesn't just appear in Google — it propagates. Background check sites aggregate court records. AI assistants surface arrest information when asked about you. Wikipedia editors may cite arrest coverage. Each new platform that surfaces the record adds another search result to suppress. Our approach addresses the entire ecosystem — from [Google results](/services/negative-search-results) to [AI search answers](/services/ai-search-reputation) — not just the original mugshot site." },
      { title: "After Removal: Rebuilding Your Search Presence", content: "Removing arrest records creates gaps in your search results. We fill those gaps with positive, career-building content before other negative results can rise. The goal isn't just removal — it's replacement. Your search results should tell the story of your career and achievements, not a single bad night from years ago. Clients who want ongoing assurance typically transition to our [reputation protection monitoring](/services/reputation-protection) to ensure old records don't resurface on new aggregator sites." },
    ],
    relatedServices: [
      { slug: "google-results-removal", anchor: "permanent Google content removal" },
      { slug: "negative-search-results", anchor: "search result suppression" },
    ],
    relatedBlog: [],
  },
  {
    slug: "leaked-content-removal",
    title: "Leaked Content Removal for Celebrities & Public Figures",
    h1: "Emergency Leaked Content Removal",
    metaDesc: "Rapid removal of leaked private content from the internet. DMCA takedowns, platform escalation, and search suppression. Emergency response.",
    heroDesc: "Leaked private content requires the fastest possible response. Our team begins takedowns within the first hour — across every platform, search engine, and content host simultaneously. Call now.",
    sections: [
      { title: "Speed Is Everything — Every Hour Matters", content: "Every hour leaked content remains online, it spreads to more platforms, gets cached by more services, downloaded by more users, and ingested by more AI systems. Our emergency response covers DMCA takedowns filed across every hosting platform simultaneously, [Google removal requests](/services/google-results-removal) submitted for search deindexing, social media platform escalations reaching trust-and-safety teams directly, and legal demand letters dispatched to publishers and hosting providers. This is the same infrastructure we use for [celebrity crisis management](/services/celebrity-crisis-management) — purpose-built for speed." },
      { title: "Platform-by-Platform Removal", content: "Each platform has different removal processes, timelines, and requirements. We know every major platform's reporting mechanism, escalation path, and response timeline from years of daily use. Google, Bing, social media platforms, video hosting sites, image boards, file sharing services, cached and archived copies — we pursue removal across every surface simultaneously. Our direct relationships with platform trust-and-safety teams accelerate response times significantly compared to standard reporting channels." },
      { title: "Legal Enforcement and Criminal Prosecution", content: "Leaked intimate content is a criminal offence in most jurisdictions. We work with specialist lawyers to pursue both civil remedies (injunctions, damages) and criminal prosecution where appropriate. Legal action serves dual purposes: removing the content and deterring further distribution. In many cases, the threat of legal proceedings alone motivates cooperation." },
      { title: "Post-Removal Search Suppression", content: "Even after content is removed from hosting platforms, references to it may persist in search results, news articles, and social media discussions. Our post-removal phase includes [search result suppression](/services/negative-search-results) for remaining references, monitoring for re-upload attempts, [AI search correction](/services/ai-search-reputation) to prevent AI assistants from referencing the leak, and ongoing surveillance for new distribution channels. Clients typically transition to our [reputation protection retainer](/services/reputation-protection) for long-term monitoring." },
    ],
    relatedServices: [
      { slug: "celebrity-crisis-management", anchor: "crisis management" },
      { slug: "google-results-removal", anchor: "Google content removal" },
    ],
    relatedBlog: [],
  },
  {
    slug: "scandal-recovery",
    title: "Celebrity Scandal Recovery & Reputation Rebuilding",
    h1: "Scandal Recovery: Rebuild Your Reputation",
    metaDesc: "Strategic reputation rebuilding after a celebrity scandal. Suppress negative search results, reshape the narrative, and reclaim your public image.",
    heroDesc: "A scandal doesn't have to be the end of your story. We've helped hundreds of public figures rebuild their search results, reshape public perception, and write the next chapter on their own terms.",
    sections: [
      { title: "The Scandal Recovery Timeline: What's Actually Realistic", content: "Recovery is a process, not an event. Months 1–3: Stabilise your search results. We begin [content suppression](/services/content-suppression), secure your [Wikipedia page](/services/wikipedia-for-celebrities), file [removals where eligible](/services/google-results-removal), and establish monitoring. Months 3–6: Build and rank positive counter-narrative content — your official website, social profiles, earned media, and strategic placements begin displacing scandal coverage from page one. Months 6–12: Consolidate your new search presence and establish ongoing defense. Beyond 12 months: Ongoing [reputation monitoring](/services/reputation-protection) ensures your recovery holds. We've detailed realistic timelines in our guide on [how long it takes to suppress negative Google results](/blog/how-long-suppress-negative-google)." },
      { title: "The Three Pillars of Scandal Recovery", content: "Pillar 1 — Suppression: Push scandal coverage off page one through strategic [positive content creation and ranking](/services/content-suppression). Pillar 2 — Narrative: Build a forward-looking story that acknowledges growth without dwelling on the past. The public is more forgiving than the internet suggests — people genuinely respond to a redemption arc when it feels real. Pillar 3 — Prevention: Establish [monitoring and defense systems](/services/reputation-protection) that catch any resurgence early and prevent new negative content from gaining traction." },
      { title: "Why 'Waiting for It to Blow Over' Doesn't Work", content: "The most expensive mistake public figures make after a scandal is doing nothing. The assumption is that time heals everything — that Google results will naturally shift as the news cycle moves on. They don't. Without intervention, scandal coverage becomes more entrenched over time as it accumulates links, citations, and authority. We've explained [why old tabloid articles keep ranking](/blog/old-tabloid-articles-ranking) in detail — the same mechanics apply to scandal coverage. Old coverage can still be worked on years later. Their results were still dominated by the scandal. Starting sooner saves time, money, and career opportunities." },
      { title: "The Role of Genuine Change in Recovery", content: "The most effective scandal recoveries involve genuine action — charitable work, professional excellence, community contribution, or meaningful growth that gives media and the public a new story to tell. We don't manufacture this. We help clients identify, amplify, and strategically position the real work they're doing. For [actors and entertainers](/who-we-serve/actors-entertainers) rebuilding a career, or [athletes](/who-we-serve/athletes-sports-stars) protecting endorsement value, visible genuine change is the most powerful reputation asset there is." },
    ],
    relatedServices: [
      { slug: "celebrity-crisis-management", anchor: "crisis management services" },
      { slug: "negative-search-results", anchor: "negative result suppression" },
      { slug: "reputation-protection", anchor: "ongoing reputation protection" },
    ],
    relatedBlog: [
      { slug: "first-48-hours-celebrity-crisis", anchor: "the first 48 hours after a scandal" },
      { slug: "10-celebrity-reputation-disasters", anchor: "10 celebrity reputation disasters and what they did wrong" },
    ],
  },
];
