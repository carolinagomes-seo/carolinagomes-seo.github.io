import { getCollection, type CollectionEntry } from 'astro:content';

export type Locale = 'en' | 'pt';
export type Post = CollectionEntry<'blog'> | CollectionEntry<'blogPt'>;

// Published (non-draft) posts, newest first
export async function getPosts(locale: Locale = 'en'): Promise<Post[]> {
	const entries: Post[] =
		locale === 'pt'
			? await getCollection('blogPt', ({ data }) => !data.draft)
			: await getCollection('blog', ({ data }) => !data.draft);

	return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const postUrl = (post: Post, locale: Locale = 'en') =>
	locale === 'pt' ? `/pt/blog/${post.id}/` : `/blog/${post.id}/`;

// "SEO basics" -> "seo-basics", used in ?topics=
export const topicSlug = (category: string) =>
	category
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

// Related posts in the same locale: prioritize same category and shared tags, then recency
export async function getRelatedPosts(
	current: Post,
	locale: Locale = 'en',
	limit = 3,
): Promise<Post[]> {
	const posts = await getPosts(locale);
	const currentCategory = topicSlug(current.data.category);
	const currentTags = new Set((current.data.tags ?? []).map((t) => t.toLowerCase()));

	const score = (post: Post) => {
		let points = 0;
		if (topicSlug(post.data.category) === currentCategory) points += 3;
		for (const tag of post.data.tags ?? []) {
			if (currentTags.has(tag.toLowerCase())) points += 1;
		}
		return points;
	};

	return posts
		.filter((post) => post.id !== current.id)
		.sort((a, b) => score(b) - score(a) || b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
		.slice(0, limit);
}