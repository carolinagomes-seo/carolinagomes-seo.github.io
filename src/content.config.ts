import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogSchema = ({ image }: SchemaContext) =>
	z.object({
		title: z.string(),
		// Shorter title for <title> when the full one doesn't fit before " | Ana Carolina Gomes"
		// (39 characters or less). The H1 and schema keep `title`.
		seoTitle: z.string().max(39).optional(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		category: z.string(),
		tags: z.array(z.string()).optional(),
		// Cover image (a file in src/assets) and its alt text
		image: image(),
		imageAlt: z.string(),
		// Photo credit shown under the cover image
		imageCredit: z.string().optional(),
		imageCreditUrl: z.string().optional(),
		// Optional slug of the translated version in the other language (for hreflang and language switcher)
		translationSlug: z.string().optional(),
		draft: z.boolean().default(false),
	});

const caseStudySchema = ({ image }: SchemaContext) =>
	z.object({
		title: z.string(),
		// Shorter title for <title> when the full one doesn't fit before " | Ana Carolina Gomes"
		// (39 characters or less). The H1 and schema keep `title`.
		seoTitle: z.string().max(39).optional(),
		// Shown on the list card and as the page lede
		description: z.string(),
		// Meta description (and schema description) when it should differ from the card text;
		// aim for 120–155 characters
		metaDescription: z.string().optional(),
		type: z.enum(['professional', 'course', 'personal']),
		order: z.number().default(99),
		draft: z.boolean().default(false),
		// Headline number shown on the right of the row
		metric: z.object({ value: z.string(), label: z.string() }).optional(),
		// Shown instead of a metric while the work isn't finished
		status: z
			.object({ label: z.string(), tone: z.enum(['progress', 'ongoing']), note: z.string() })
			.optional(),
		pubDate: z.coerce.date(),
		// Set when the case is revised; shown on the page and used as dateModified
		updatedDate: z.coerce.date().optional(),
		// Share and schema image (a file in src/assets); without one, the default social image is used
		image: image().optional(),
		imageAlt: z.string().optional(),
		tools: z.array(z.string()).default([]),
		// Full write-up as a PDF in public/, offered as a download on the case page
		report: z.string().optional(),
		// Optional slug of the translated version in the other language (for hreflang and language switcher)
		translationSlug: z.string().optional(),
	});

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: blogSchema,
});

const blogPt = defineCollection({
	loader: glob({ base: './src/content/blog-pt', pattern: '**/*.md' }),
	schema: blogSchema,
});

const caseStudies = defineCollection({
	loader: glob({ base: './src/content/case-studies', pattern: '**/*.md' }),
	schema: caseStudySchema,
});

const caseStudiesPt = defineCollection({
	loader: glob({ base: './src/content/case-studies-pt', pattern: '**/*.md' }),
	schema: caseStudySchema,
});

export const collections = { blog, blogPt, caseStudies, caseStudiesPt };
