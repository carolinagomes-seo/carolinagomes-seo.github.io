---
title: 'How I Built a Free SEO Portfolio With Astro and GitHub Pages'
seoTitle: 'How I Built My SEO Portfolio With Astro'
description: 'How I built my SEO portfolio in five days for $0 with Astro and GitHub Pages: 12 steps, the mistakes I fixed, and the SEO, schema, and GEO setup.'
pubDate: 2026-10-10
updatedDate: 2027-01-01
category: 'Technical SEO'
tags:
  - 'Technical SEO'
  - 'Astro'
  - 'GitHub Pages'
  - 'Schema markup'
  - 'GEO'
image: '../../assets/website-wireframe-sketches-black-and-white.jpg'
imageAlt: 'Black-and-white photo of hand-drawn wireframe sketches for a desktop website layout and two mobile screens, shaded in watercolor on paper'
imageCredit: 'Hal Gatewood on Unsplash'
imageCreditUrl: 'https://unsplash.com/photos/tZc3vjPCk-Q'
translationSlug: 'como-criei-meu-portfolio-seo'
---

I built my SEO portfolio as a static Astro site, hosted for free on GitHub Pages and published automatically with GitHub Actions. It took five days, from October 6 to 10, 2026, including fixing deploy errors and going through a full rebrand. The total cost was $0.

I'd never used Node.js or a static site generator before this project, so I built it with help from Claude Code. This post walks through the exact process—the steps, the trade-offs, the mistakes I hit, and what I'd do differently—for the live site you're reading right now at [carolinagomes-seo.github.io](/).

> **Key takeaways**
>
> - A static site gives you complete control over technical SEO at zero cost.
> - Lock in your brand name and URL before writing any code: every URL change resets your Search Console history.
> - Most setup errors came from file paths, naming, and a misplaced workflow file—not from complex code.
> - Design for mobile first with a clear goal for the first screen instead of shrinking a desktop layout.
> - One consistent author entity across copy, JSON-LD schema, and LinkedIn helps search engines and AI tools connect your work to you.

| Project | At a glance |
| :--- | :--- |
| **Stack** | Astro (blog template), Git, GitHub, GitHub Actions, GitHub Pages, VS Code on Windows |
| **Time** | 5 days (October 6–10, 2026) |
| **Cost** | $0 (no custom domain, no paid hosting) |
| **Pages** | Home, About, Skills, Contact, Case Studies, and Blog |
| **Status** | Live, indexed in Google and Bing, and updated continuously |

## Why Did I Build a Static Site Instead of Using Wix or Webflow?

I chose a static site because it's free, has no platform ads, and gives me full control over HTML, structured data, sitemaps, and page speed. For an SEO portfolio, that control is the whole point: the site itself demonstrates the technical work.

There was a second reason. [Search Engine Land's beginner guide](https://searchengineland.com/guide/what-is-seo) points out that one of the best ways to learn SEO is to build your own site and test what works. I wanted a live sandbox to practice technical SEO and GEO, not just write about them.

Here's how the main options compared for my needs:

| Platform | Cost to start | Control over technical SEO | Why I skipped it |
| :--- | :--- | :--- | :--- |
| Wix | Free plan available | Limited | Free plan displays platform ads and restricts code-level changes |
| Squarespace | Paid only | Limited | No free tier |
| Webflow | Free plan available | Good | Free tier limits page count and blocks custom domains |
| Google Sites | Free | Very limited | Almost no control over schema, metadata, or HTML |
| **Static site (Astro)** | **Free** | **Full** | **Chosen** |

The trade-off is real: a static site requires learning a few developer tools. If you just need a simple brochure page online quickly, a visual builder works fine. If you want to understand how websites actually work under the hood, a static site teaches you far more.

## Why Astro, and Why GitHub Pages Instead of Vercel?

I picked Astro because it outputs clean static HTML, and GitHub Pages because a static portfolio doesn't need server-side complexity. The deciding factor for hosting wasn't extra features—it was keeping a stable URL.

**Why Astro:** Astro ships plain HTML by default, so search engines and AI crawlers can read every page without executing JavaScript. It also includes built-in sitemap support and content collections, letting me manage blog posts and case studies as Markdown files. I looked at Hugo and hand-coded HTML too, but Astro's blog template gave me a working foundation in minutes.

**Why I passed on Vercel:** Vercel, Netlify, and Cloudflare Pages are all solid hosts, and Vercel adds perks like preview deploys, redirects, and custom headers. By the time I considered switching, though, my site was already live on GitHub Pages. Moving would've changed the domain, forcing a new Search Console property and restarting indexing from scratch.

For SEO, keeping a stable address matters more than chasing hosting extras.

Here are the other core decisions I made early on:

| Decision | What I chose | Alternatives | Why |
| :--- | :--- | :--- | :--- |
| Case studies | Markdown collection with a status field | Hard-coded pages | New projects are added as text; unfinished ones show cleanly as "In progress" |
| Font | Self-hosted Hanken Grotesk, preloaded | Google Fonts link | Same typography, one fewer external request, better Core Web Vitals |
| Brand | Carolina Gomes, SEO & Brand | ACmkt and other short names | ACmkt clashed with existing businesses, and other options were taken in search |
| Address | carolinagomes-seo.github.io | Custom domain | Free, and a custom domain can be added later without rebuilding |
| Positioning | Competitive international markets | Single-niche focus | Highlights real results without locking the portfolio into one vertical |

## What Do You Need Before You Start?

You need four free tools: Node.js, Git, a GitHub account, and a code editor. You don't need a programming background, but you will spend plenty of time in the terminal.

- **[Node.js](https://nodejs.org/en):** runs Astro locally. I installed v24 LTS via the Windows installer and skipped the Docker prompt.
- **[Git](https://git-scm.com/):** tracks your changes and pushes code to GitHub.
- **A [GitHub](https://github.com/) account:** hosts your repository and publishes the site through GitHub Pages. Pick your username carefully—it becomes part of your URL.
- **[VS Code](https://code.visualstudio.com/):** a free code editor with a built-in terminal.

Before installing anything, finalize two things: your brand name and your final URL. I learned that the hard way, as the mistakes section shows.

## How Do You Build and Publish an Astro Site on GitHub Pages?

You initialize an Astro project, push it to a GitHub repository named after your username, and let GitHub Actions build and deploy the site on every push. Here are the 12 steps I followed, from choosing a platform to requesting indexing. Astro's official [GitHub Pages deploy guide](https://docs.astro.build/en/guides/deploy/github/) covers steps 4 through 7 in detail.

1. **Choose the platform.** I compared Wix, Squarespace, Webflow, and a static site, and went with Astro.
2. **Install the tools.** Node.js, Git, and VS Code.
3. **Create the Astro project.** Run `npm create astro@latest` in the terminal, select the blog template, and run `npm run dev` to preview locally at `localhost:4321`.
4. **Create the GitHub repository.** Name it `username.github.io` using your exact GitHub username so the site deploys at the root domain without a subfolder.
5. **Set the site URL.** In `astro.config.mjs`, set `site: 'https://username.github.io'`. Astro uses this for canonical tags and sitemaps.
6. **Add the deploy workflow.** Create `.github/workflows/deploy.yml` using Astro's official action so every push to `main` rebuilds and publishes automatically.
7. **Push and switch Pages to GitHub Actions.** Make the repo public, go to Settings → Pages, and set the source to GitHub Actions. My first green deploy came after fixing the workflow path and Node version.
8. **Plan the site architecture.** I mapped out a sticky header and six main pages: Home, About, Skills, Contact, Case Studies, and Blog, using a minimal black-and-white palette.
9. **Set up case studies as a content collection.** Each project is a Markdown file following a shared outline (challenge, strategy, execution, results), with a status field for ongoing work so there are no broken links.
10. **Implement technical SEO and GEO.** Connected JSON-LD schema, Open Graph share images, favicon, `robots.txt`, an auto-generated `llms.txt`, self-hosted fonts, and trailing-slash URLs.
11. **Publish the first content.** The [GreenSip case study](/case-studies/greensip-mini-capstone/) and [*What Is SEO? A Simple, Complete Guide for Beginners*](/blog/what-is-seo/), paired with an optimized cover image.
12. **Clean up and request indexing.** I stripped out template leftovers, submitted the sitemap in [Google Search Console](https://search.google.com/search-console/about), requested indexing, and imported the site into [Bing Webmaster Tools](https://www.bing.com/webmasters/about).

One thing that looked like a bug wasn't: right after I submitted the sitemap, Search Console displayed "Couldn't fetch." New properties often show that message until Google processes the file for the first time.

## How Did I Design the Pages for Visitors and Search Engines?

I redesigned the site one page at a time using a straightforward loop: spot the friction, mock up alternatives, pick one, and ship it. The first version worked technically, but it looked like an early draft.

Reviewing desktop and mobile screenshots surfaced the main issues:

- **My name was buried** in small gray text, hiding the primary entity from both visitors and crawlers.
- **My strongest metric sat halfway down the page** in small type.
- **Tool tags looked like clickable buttons** because they shared the same border style as links.
- **Contrast was weak and tap targets were small**, around 32px tall.
- **Facts drifted across pages**, including a metric and a publication date.
- **Mobile was just a shrunk-down desktop**, with a huge hero photo pushing all content below the fold.

Every page then went through the same seven-step pass:

1. Capture live screenshots on desktop and mobile widths (390px–430px).
2. Audit against UX fundamentals: hierarchy, contrast, tap targets, spacing, and consistency.
3. Mock up two to four layout options side by side using real copy and my actual photo.
4. Pick one direction and refine it with small, specific adjustments.
5. Standardize spacing on an 8px scale.
6. Write a concrete implementation spec for Claude Code with exact sizes, colors, copy, accessibility rules, and schema.
7. Build, test from 360px to 2560px, and validate structured data in Google's [Rich Results Test](https://search.google.com/test/rich-results).

**Mobile got its own layout order instead of a compressed desktop.** My first mobile homepage stacked every desktop block and ran roughly 3,000px tall. The final version is about 1,400px—nearly half. I prioritized what a visitor needs on the first screen (who I am, two primary buttons, and recent posts) and trimmed or reordered the rest. The large portrait became a compact avatar next to my name, and navigation moved to a thumb-friendly floating button.

**Every design choice also had to stay crawlable.** Collapsible sections on the About and Skills pages use native HTML `<details>` elements so all copy stays in the HTML for search engines. Blog topic filters only hide posts that already exist in the DOM, and shorter mobile copy switches via CSS rather than JavaScript injection.

## What Went Wrong, and How Did I Fix It?

Most errors came from file paths, naming mismatches, and one misplaced file—rarely from the application code itself. If your first deploy fails, check these items first:

| Problem | Cause | Fix |
| :--- | :--- | :--- |
| Project created in the wrong folder | Folder path included an accented character (`Portfólio`) | Switched to plain ASCII paths with no spaces, like `C:\projects\portfolio` |
| "Repository not found" on push | Repo name didn't match my hyphenated GitHub username | Renamed the repo to `username.github.io` and updated the remote with `git remote set-url` |
| Site didn't publish | Repository was set to private | Switched the repo to public (required for free GitHub Pages) |
| Workflow never triggered | `deploy.yml` was saved in `.github/` instead of `.github/workflows/` | Moved it with `git mv` |
| "No event triggers defined in on" | Workflow file was empty or used tabs instead of spaces | Re-pasted valid YAML using spaces |
| Build failed (exit code 1) | Workflow ran an older Node version | Added `node-version: 24` to the Astro action |
| Two deploys competing | Pages source was set to "Deploy from a branch" | Switched Pages source to GitHub Actions |
| `npm` blocked in PowerShell | Windows script execution policy | Ran `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Astro config wouldn't load | Accidentally pasted header code into `astro.config.mjs` | Restored with `git checkout -- astro.config.mjs` |
| Personal email exposed publicly | Used the wrong address in the initial version | Replaced it across all files with find-and-replace in VS Code |
| Brand name already taken | Didn't check search results before building | Rebranded to my own name, requiring a new username, URL, and Search Console property |

The redesign had its own missteps, mostly from overcomplicating things. I added heavy white cards and a dark contact band before stripping them back to clean horizontal rows. My first blog filter was a dropdown that covered the post list, so I replaced it with an inline panel. In every case, the fix was the same: change one variable at a time.

## How Did I Set Up Technical SEO and Schema?

The site follows the same technical checklist I'd apply to a client project or a [small business website](/blog/seo-for-small-businesses/): easy to crawl, unambiguous about who's behind it, and fast. If these terms are new to you, start with my [beginner's guide to SEO](/blog/what-is-seo/).

**Crawling and indexing**

- A canonical URL on every indexable page, consistently using a trailing slash.
- Auto-generated XML sitemaps, excluding unfinished case studies that don't have full pages yet.
- A `robots.txt` file welcoming search and AI crawlers and pointing directly to the sitemaps.
- Internal links written with trailing slashes so GitHub Pages never has to redirect them.

**Structured data (JSON-LD)**

The main architectural choice was defining myself as a single `Person` entity with a stable `@id` that every page references. That way, search engines and AI systems connect every article and project to the same author.

- **One `Person` node** with a fixed `@id` linking my role, location, skills, certifications, and LinkedIn profile.
- **Every blog post** outputs `BlogPosting` referencing that `Person` as author and publisher, along with dates, word count, reading time, and category—plus `FAQPage` extracted directly from the post's `## FAQ` section.
- **Case studies** use `Article` and `BreadcrumbList`; the About page uses `ProfilePage`; the site root uses `WebSite`.
- **Word count and reading time are calculated automatically** from the Markdown body so the visible page and JSON-LD never drift out of sync.
- **Visible bylines and author boxes match the schema** so human readers and crawlers see the exact same facts.

Search Console validated the breadcrumbs cleanly, and I run new templates through the Rich Results Test before deploying.

**Performance and media**

- Self-hosted, preloaded font (`Hanken Grotesk`).
- Cover images renamed descriptively, compressed, converted to WebP at build time, and loaded with `fetchpriority="high"` on post pages since they're the Largest Contentful Paint element.
- Descriptive alt text on content images and photo credits on every stock image.

**Sharing**

- Open Graph and X cards with 1200 × 630 share images.
- Custom SVG and ICO favicons.

## What Did I Do for GEO and AI Search?

For GEO (Generative Engine Optimization), I focused on making the site easy for AI systems to parse, verify, and cite: direct answers, clean structure, and consistent authorship. These align with recommendations from [Reply's GEO guide](https://www.reply.com/en/digital-experience/geo-content-optimization) and [Geeky Tech](https://www.geekytech.co.uk/geo-in-different-content-types-blogs-guides-docs/).

- **Direct opening answers.** The first paragraph of every post gives the complete answer up front.
- **Clear headings and an "On this page" table of contents**, making it easy for both readers and crawlers to jump to a specific section.
- **Consistent entity signals.** My name, specialties, and work appear identically across copy, JSON-LD schema, and LinkedIn.
- **An auto-generated `llms.txt` file**, summarizing the site for AI assistants. Since it's a [community proposal](https://llmstxt.org/) rather than a ranking factor, I treat it as a lightweight extra.
- **AI crawlers allowed** in `robots.txt`.
- **Bing Webmaster Tools**, because Bing's index feeds Microsoft Copilot and several AI search tools.

With the site live and indexed in both Google and Bing, I now track the questions this blog answers across ChatGPT, Perplexity, and Gemini to see which sources get cited and where I need to raise the bar.

## What Would I Do Differently Next Time?

The biggest lesson was locking in the brand name and URL before writing a single line of code. Here's the exact order I'd follow from scratch:

1. **Search the brand name first.** Check Google, business registries, and freelance platforms before committing to a name.
2. **Finalize the URL before setting up Search Console.** Pick your host, username, or custom domain first so you don't reset indexing later.
3. **Use a professional email from day one.** An old address stays in public Git history even after you replace it.
4. **Keep local folder paths simple.** No accents or spaces.
5. **Open the project folder in VS Code first** so every terminal starts in the right directory.
6. **Verify the workflow file path and Node version** before the first push.
7. **Strip the starter template early.** Delete sample posts, placeholder images, and unused components before they enter the sitemap.
8. **Capture a baseline first.** Save PageSpeed scores and Search Console metrics before making changes.
9. **Design for mobile and the first screen first**, then expand to desktop.
10. **Set design tokens and an 8px spacing scale on day one.**
11. **Keep one data file for shared facts** (metrics, dates, author bio) so every page stays in sync.
12. **Plan the author entity and schema first**, since they determine what needs to be visible on the page.
13. **Document proof as you build**—screenshots and before-and-after numbers—instead of reconstructing them later.

## Final Thoughts

Building an Astro portfolio on GitHub Pages proves you don't need a software budget to get full technical SEO control—as long as you lock in your name, URL, and folder structure early.

Want to see the zero-cost tools I configured on this site and what each one reported? Read [Free SEO tools in 2026: the stack I actually use](/blog/free-seo-tools/). If you'd like to talk about an SEO or GEO project, [get in touch](/contact/) or [connect with me on LinkedIn](https://www.linkedin.com/in/anacpsg).

## FAQ

### Is GitHub Pages good for SEO?

Yes, for a static site. It serves plain HTML over HTTPS, and you have full control over your sitemap, `robots.txt`, canonical URLs, and structured data. A stable URL and clean architecture matter far more than the hosting provider.

### Can I switch to a custom domain later?

Yes. GitHub Pages supports custom domains, and Astro's deploy docs walk through the setup. Just plan the migration carefully: a new domain means a new Search Console property and redirects from the old URLs.

### Do I need to know how to code?

No, though you'll pick up the basics along the way. I started with zero experience in Node.js, Git, or static site generators and used Claude Code to work through setup and errors. Expect to spend most of your time on configuration, file paths, and deploy settings.

### Is it really free?

Yes. Astro, Node.js, Git, VS Code, and GitHub Pages are all free for a public repository. The only optional cost is buying a custom domain.

### How long does it take to launch?

It took me five days from installing the tools to requesting indexing, including a full rebrand. Without the rebrand and initial deploy mistakes, a clean site can go live in one or two days.

## Sources

- Astro Docs: [Deploy your Astro site to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- Search Engine Land: [What is SEO? Search engine optimization](https://searchengineland.com/guide/what-is-seo)
- Reply: [The new search: how to master generative engine optimization](https://www.reply.com/en/digital-experience/geo-content-optimization)
- Geeky Tech: [GEO in different content types: blogs, guides, docs](https://www.geekytech.co.uk/geo-in-different-content-types-blogs-guides-docs/)
- llmstxt.org: [The llms.txt proposal](https://llmstxt.org/)
- Google: [Rich Results Test](https://search.google.com/test/rich-results) and [Search Console](https://search.google.com/search-console/about)
- Microsoft: [Bing Webmaster Tools](https://www.bing.com/webmasters/about)