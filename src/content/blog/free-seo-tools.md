---
title: 'Free SEO Tools in 2026: The Stack I Actually Use'
seoTitle: 'Free SEO Tools in 2026: My Stack'
description: 'The free SEO tools I use on my own site: Search Console, Bing Webmaster Tools, GA4, PageSpeed Insights, Ahrefs, Screaming Frog, and AI checks.'
pubDate: 2026-11-04
updatedDate: 2027-01-01
category: 'SEO tools'
tags:
  - 'SEO tools'
  - 'Technical SEO'
  - 'Google Search Console'
  - 'Bing Webmaster Tools'
  - 'GEO'
image: '../../assets/free-seo-tools-laptop-dock-keyboard-black-and-white.jpg'
imageAlt: 'Black and white close-up of a laptop in the dark, with a row of app icons on the screen and backlit keyboard keys in the foreground'
imageCredit: 'Xuancong Meng on Unsplash'
imageCreditUrl: 'https://unsplash.com/photos/bNf2me0mjCA'
translationSlug: 'ferramentas-seo-gratis'
---

You can cover the core foundations of SEO without paying for software. Google Search Console, Bing Webmaster Tools, Google Analytics 4, PageSpeed Insights, and free tiers from Ahrefs show how crawlers read your site, how fast it loads, who links to you, and how often AI tools cite your pages. Paid suites save time and add competitor intelligence, but they aren't where you need to start.

In October 2026, I launched this portfolio at zero cost and set up every tool below on it—including the setup quirks and false alarms that tripped me up along the way.

> **Key takeaways**
>
> - Start with Google Search Console and Bing Webmaster Tools: they report direct search-engine data rather than estimates.
> - Bing Webmaster Tools includes an AI Performance report showing Copilot and Bing AI citations.
> - Free tiers of paid suites work well for your own verified domain; limits show up first on competitor research.
> - Small sites can run thorough technical audits without paid licenses.
> - Free still takes effort: initial configuration and baseline data collection take time.

## Which Free SEO Tools Do You Actually Need?

Most websites need six free tools: two from search engines, one for analytics, one for speed, one for backlinks, and one crawler. Here's the stack I wired up on this site, in the order I'd install it again.

| Order | Tool | Core job | Free limit | Practical use |
| --- | --- | --- | --- | --- |
| 1 | [Google Search Console](https://search.google.com/search-console/about) | Crawling, indexing, queries, and sitemaps | Free for verified sites | Index coverage, search performance, sitemaps |
| 2 | [Bing Webmaster Tools](https://www.bing.com/webmasters/about) | Bing indexing plus AI citation reporting | Free | Bing coverage and Copilot citations |
| 3 | [Google Analytics 4](https://analytics.google.com/) | Visitor behavior and conversions | Free | Traffic sources, engagement, events |
| 4 | [PageSpeed Insights](https://pagespeed.web.dev/) | Speed and Core Web Vitals | Free on public URLs | Before-and-after baselines |
| 5 | [Ahrefs Webmaster Tools](https://ahrefs.com/webmaster-tools) | Site audit, backlinks, and own keywords | 5,000 crawl credits/month; 1,000 rows visible | Backlinks and technical checks |
| 6 | [Screaming Frog SEO Spider](https://www.screamingfrog.co.uk/seo-spider/) | Full site crawling | Up to 500 URLs per crawl | Technical audits of small sites |

If you only have an hour, set up the first two first. Everything else builds on accurate indexing and query data.

## Why Should You Start With Google Search Console and Bing Webmaster Tools?

They're the only tools giving you first-party data from the search engines themselves: what's indexed, what triggers impressions, and what's blocked. Third-party tools model; these two report.

**Google Search Console** handles sitemap submission, index inspection, and query reporting. Keep in mind that Google folds AI Overviews and AI Mode impressions/clicks into standard performance reports rather than breaking them out separately (as [Momentic](https://momenticmarketing.com/blog/bing-wmt-ai-performance-report) notes).

**Bing Webmaster Tools** imports cleanly from Search Console in minutes. It matters both because Bing powers Microsoft Copilot and because its AI Performance report (launched in public preview in February 2026) surfaces citation visibility.

What happened when I set them up: Google indexed the homepage, blog index, and early posts within days, while the sitemap sat on "Couldn't fetch" for days despite being valid. A few practical lessons:

- Double-check the exact sitemap URL—Astro generates `sitemap-index.xml`, not `sitemap.xml`.
- Test the sitemap with URL Inspection to confirm Google can fetch it.
- Don't delete and resubmit repeatedly on a brand-new property.
- Request indexing for priority URLs while waiting for initial processing.

## What Are the Best Free Tools for Technical SEO?

For a small site, four free tools cover most technical checks: PageSpeed Insights, Google's Rich Results Test, Screaming Frog, and Ahrefs Site Audit.

| Tool | What it checks | Free limit |
| --- | --- | --- |
| [PageSpeed Insights](https://pagespeed.web.dev/) | Speed, Core Web Vitals, accessibility, basics | Free, any public URL |
| [Rich Results Test](https://search.google.com/test/rich-results) | Structured-data eligibility | Free, any public URL |
| [Screaming Frog SEO Spider](https://www.screamingfrog.co.uk/seo-spider/pricing/) | Broken links, redirects, titles, duplicates, sitemaps | 500 URLs per crawl |
| [Ahrefs Site Audit](https://ahrefs.com/webmaster-tools) | 170+ technical and on-page checks over time | 5,000 crawl credits/month, verified sites |

On my October 16, 2026 baseline run, both blog posts scored 100 on mobile and desktop performance, and the homepage scored 97 mobile / 95 desktop—with mobile LCP at 2.5s flagging the hero image as the main optimization target. Save baselines before making changes, and pair these checks with my guide on [SEO for small businesses](/blog/seo-for-small-businesses/) if you're tuning a lean commercial site.

## What Are the Best Free Tools for Keyword Research?

The strongest free demand signals come from Google itself: Search Console for queries already generating impressions, and SERP features for how buyers phrase follow-up questions.

| Tool | Best for | Trade-off |
| --- | --- | --- |
| Google Search Console | Real queries already bringing impressions | Requires prior indexing and impressions |
| Google SERP features | Autocomplete, "People also ask," related searches | Manual, one query at a time |
| [Google Trends](https://trends.google.com/trends/) | Relative interest across time and regions | Relative index, not raw volume |
| [Google Keyword Planner](https://ads.google.com/home/tools/keyword-planner/) | Keyword ideas and ranges | Requires Google Ads account |
| [Ahrefs Free Keyword Tools](https://ahrefs.com/free-seo-tools) | Topic ideas and difficulty snapshots | Tight per-search caps |
| Free accounts (Semrush, Ubersuggest) | Quick competitor checks | Small daily query limits |

Start with questions and Trends direction before debating volume ranges.

## What Are the Best Free Tools for Backlinks and Off-Page SEO?

For your own domain, Ahrefs Webmaster Tools is the most practical free option. For external domains, free checkers only show samples—useful for prospecting ideas, not full audits.

| Tool | What it shows | Free limit |
| --- | --- | --- |
| Search Console (Links report) | Referring domains and top linked pages | Own site only; up to top 1,000 links |
| [Ahrefs Webmaster Tools (Site Explorer)](https://ahrefs.com/webmaster-tools) | Backlinks, `rel` types, broken links | Verified sites; up to 1,000 rows |
| [Ahrefs Backlink Checker](https://ahrefs.com/backlink-checker) | Sample backlinks for any domain | Top results only |
| [Google Alerts](https://www.google.com/alerts) | New brand or topic mentions | Free |
| Search operators | Unlinked mentions (`"brand" -site:domain.com`) | Manual |

My monthly free routine: check Search Console and AWT for gains/losses, follow up on unlinked mentions, inspect competitor samples for resource pages, and manually vet every domain before pitching (see [how to evaluate backlinks](/blog/how-to-evaluate-backlinks/) and [what link building is](/blog/what-is-link-building/)).

## What Are the Best Free Tools for Analytics and Reporting?

GA4 shows post-click behavior, and Looker Studio turns Search Console plus GA4 into a single monthly report.

- **[Google Analytics 4](https://analytics.google.com/):** channels, engagement, conversions, and referral filtering for AI domains like `chatgpt.com` and `perplexity.ai`.
- **[Ahrefs Web Analytics](https://ahrefs.com/web-analytics):** included in AWT up to 1M events per project, useful as a privacy-minded secondary view.
- **[Looker Studio](https://lookerstudio.google.com/):** one-page monthly rollup combining impressions, clicks, top URLs, and new referring domains.

## How Can You Check AI Visibility for Free?

Bing Webmaster Tools' AI Performance report is the clearest free source for AI citations inside Copilot and Bing AI answers. For ChatGPT, Perplexity, and Gemini, a monthly manual prompt log is still the most reliable zero-cost method:

1. Maintain 10–20 realistic buyer and informational questions your pages answer.
2. Run the exact prompts across ChatGPT, Perplexity, and Gemini.
3. Log whether your brand appears and which third-party URLs get cited instead.
4. Compare month over month—and treat recurring rival citations as outreach targets.

## What Did I Skip, and Why?

Knowing what to delay saves time and budget on a small site:

- **BigQuery bulk export:** requires Google Cloud billing setup ([pricing](https://cloud.google.com/pricing)), which isn't worth the overhead for a small portfolio.
- **Paid SEO suites:** great for competitor scale (Ahrefs starts at $29/month on Starter), unnecessary until a free cap blocks weekly work.
- **Dedicated daily rank trackers:** Search Console averages are enough until you manage dozens of tracked commercial keywords.

## FAQ

### Can You Do SEO With Only Free Tools?

Yes—especially on a small or new site. You'll cover indexing, speed, audits, own backlinks, and analytics; you mostly give up competitor depth and bulk automation.

### What Is the Most Important Free SEO Tool?

Google Search Console, because it's the only direct window into how Google indexes and surfaces your pages.

### Is Ahrefs Webmaster Tools Really Free?

Yes for sites you verify as yours, with monthly crawl and display limits, though it doesn't audit competitor domains.

### Is There a Free Tool to Check ChatGPT Citations?

Not directly. Bing Webmaster Tools covers Copilot and Bing AI summaries; for ChatGPT, Perplexity, and Gemini, use a recurring manual audit.

### When Should You Pay for an SEO Tool?

Upgrade when a free limit blocks a task you run every week—like competitor research or large-scale keyword tracking.

## Final Thoughts

Verify Search Console and Bing Webmaster Tools today, save GA4 and PageSpeed baselines this week, and bring in Screaming Frog and AWT when you're ready for a full audit. If you're building fundamentals from scratch, start with [What Is SEO? A Simple, Complete Guide for Beginners](/blog/what-is-seo/).

## Sources

- Ahrefs: [Ahrefs Webmaster Tools](https://ahrefs.com/webmaster-tools)
- Screaming Frog: [SEO Spider pricing](https://www.screamingfrog.co.uk/seo-spider/pricing/)
- Momentic: [Initial thoughts on AI Performance reports in Bing WMT](https://momenticmarketing.com/blog/bing-wmt-ai-performance-report)