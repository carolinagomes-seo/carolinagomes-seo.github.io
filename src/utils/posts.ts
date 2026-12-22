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
