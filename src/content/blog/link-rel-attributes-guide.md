---
title: 'Nofollow, sponsored, or UGC? A quick guide to link rel attributes'
seoTitle: 'Nofollow, sponsored, or UGC? Quick guide to link rel attributes'
description: 'What nofollow, sponsored, and ugc tell Google, when to use each one, and why qualified links can still bring traffic and brand visibility.'
pubDate: 2026-12-22
category: 'Off-page SEO'
image: '../../assets/blank-white-hang-tag-dark-gray-fabric.jpg'
imageAlt: 'Blank white rectangular hang tag with string on dark gray textured fabric'
imageCredit: 'Andrzej Gdula on Unsplash'
imageCreditUrl: '[https://unsplash.com/@andrzejgdula](https://unsplash.com/@andrzejgdula)'
draft: false
---

**A link's `rel` attribute tells Google the relationship between the linking page and your URL, specifically whether the link is an editorial endorsement, a paid placement (`sponsored`), user-generated (`ugc`), or not endorsed (`nofollow`).** Standard editorial links do not use any of these attributes.

## What does each link attribute mean?

When a website links out to another domain, it can add a `rel` value inside the HTML anchor tag to qualify the link for search engines:

```html
<a href="https://example.com/guide" rel="sponsored">Example guide</a>
```

| Attribute | What it signals to Google | Common examples | Passes ranking value? |
| --- | --- | --- | --- |
| **None (standard link)** | An editorial vote of confidence | Citations, guides, news references | Yes |
| **`rel="sponsored"`** | Paid placement or commercial agreement | Sponsored posts, ads, affiliate links | Generally no |
| **`rel="ugc"`** | Added by a user, not the site's editors | Blog comments, forum threads | Generally no |
| **`rel="nofollow"`** | The site does not want to vouch for the URL | Untrusted references or links the editor does not endorse | Generally no |

Since 2019, Google has treated `nofollow`, `sponsored`, and `ugc` as **hints** rather than strict rules for crawling, indexing, and ranking. In practice, links carrying these attributes are generally not followed and do not pass ranking credit, though Google may still use them to better understand link patterns across the web.

## Why do qualified links still matter?

Many SEOs dismiss a placement the moment they see `rel="nofollow"` or `rel="sponsored"`. That can be a mistake if the referring site has a real audience.

Even without direct PageRank transfer, qualified links can still deliver:

- **Referral traffic:** Readers click helpful links regardless of what is in the HTML.
- **Natural link profiles:** Real websites earn a mix of standard and qualified links. A profile made 100% of exact-match standard links looks artificial.
- **Brand signals for GEO:** Being mentioned and linked inside respected publications can help AI tools like ChatGPT, Perplexity, and Google's AI Overviews associate your brand with your topic.

The key is knowing what you are investing in. Paid links should carry `rel="sponsored"` (or `rel="nofollow"`). Paid links that pass ranking credit violate Google's spam policies (covered in [What is link building, and how does it work?](/blog/what-is-link-building/)).

## How to check a link's rel attribute in 10 seconds

You do not need a paid tool to verify how a link was published:

1. Open the page where your link appears.
2. Right-click the anchor text and select **Inspect**.
3. Look at the `<a href="...">` tag in the HTML panel for `rel="nofollow"`, `rel="sponsored"`, or `rel="ugc"`.
4. Check for page-level rules and redirects. Even if the link itself has no `rel` attribute, a page-level `<meta name="robots" content="nofollow">` tag or an `X-Robots-Tag: nofollow` HTTP header applies to every link on the page. It is also worth checking whether the link passes through a redirect chain.

Running this check right after a placement goes live is a quick habit to include in every campaign, alongside the broader checks in [Free SEO tools in 2026: the stack I actually use](/blog/free-seo-tools/).

## FAQ

### Do nofollow links hurt SEO?

No. `nofollow` links do not harm your site. They simply tell Google not to count the link as an editorial endorsement, and they are a normal part of any healthy backlink profile.

### Can a link have more than one rel attribute?

Yes. A site can combine values in the same tag, such as `rel="ugc nofollow"` or `rel="sponsored nofollow"`, separated by a space.

### Do rel="noopener" or rel="noreferrer" block SEO value?

No. Neither attribute stops a link from passing SEO value. However, `rel="noreferrer"` hides the referral source from the destination site, which means clicks from that link can show up as direct traffic instead of referral traffic in Google Analytics.

## Sources

- Google Search Central: [Qualify your outbound links to Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links)
- Google Search Central Blog: [Evolving "nofollow": new ways to identify the nature of links](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify)
- Google Search Central: [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies)
