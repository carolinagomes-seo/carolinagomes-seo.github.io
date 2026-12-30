// Helpers for the JSON-LD graph printed by SchemaGraph.astro
import { BLOG_ID, PERSON_ID, WEBSITE_ID, getAuthor, getEducation, getLanguages, type Locale } from '../data/author';

const FALLBACK_SITE = new URL('https://carolinagomes-seo.github.io');

// Absolute URL for a site path ("/about/#person" -> "https://carolinagomes-seo.github.io/about/#person")
export const absolute = (site: URL | undefined, path: string) => new URL(path, site ?? FALLBACK_SITE).href;

export const ids = (site: URL | undefined) => ({
	person: absolute(site, PERSON_ID),
	website: absolute(site, WEBSITE_ID),
	blog: absolute(site, BLOG_ID),
});

// BreadcrumbList from [name, path] pairs, e.g. [['Home', '/'], ['Skills', '/skills/']]
export const breadcrumb = (site: URL | undefined, items: [string, string][]) => ({
	'@type': 'BreadcrumbList',
	itemListElement: items.map(([name, path], i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name,
		item: absolute(site, path),
	})),
});

// The page itself (WebPage, ContactPage, CollectionPage...), about the author
export const pageNode = (
	site: URL | undefined,
	{ path, name, description, type = 'WebPage', extra = {} }: {
		path: string;
		name: string;
		description?: string;
		type?: string;
		extra?: Record<string, unknown>;
	},
) => {
	const url = absolute(site, path);
	const inLanguage = path === '/pt' || path.startsWith('/pt/') ? 'pt-BR' : 'en';
	return {
		'@type': type,
		'@id': `${url}#webpage`,
		url,
		name,
		...(description ? { description } : {}),
		inLanguage,
		isPartOf: { '@id': ids(site).website },
		about: { '@id': ids(site).person },
		...extra,
	};
};

// The Blog, short form. Posts add it so their isPartOf resolves on the same page;
// the blog index extends it with the description and the post list.
export const blogNode = (site: URL | undefined, locale: 'en' | 'pt' = 'en') => {
	const path = locale === 'pt' ? '/pt/blog/' : '/blog/';
	return {
		'@type': 'Blog',
		'@id': locale === 'pt' ? `${absolute(site, path)}#blog` : ids(site).blog,
		url: absolute(site, path),
		name: 'Blog',
		inLanguage: locale === 'pt' ? 'pt-BR' : 'en',
		isPartOf: { '@id': ids(site).website },
		author: { '@id': ids(site).person },
		publisher: { '@id': ids(site).person },
	};
};

// The case studies list page, short form, so a case study's isPartOf resolves on the same page
export const caseStudiesNode = (site: URL | undefined, locale: 'en' | 'pt' = 'en') =>
	pageNode(site, {
		path: locale === 'pt' ? '/pt/case-studies/' : '/case-studies/',
		name: locale === 'pt' ? 'Projetos' : 'Case studies',
		type: 'CollectionPage',
	});

// The full Person entity (printed once on every page by SchemaGraph.astro)
export async function personNode(site: URL | undefined, locale: Locale = 'en') {
	const author = getAuthor(locale);
	const education = getEducation(locale);
	const languages = getLanguages(locale);
	return {
		'@type': 'Person',
		'@id': ids(site).person,
		name: author.name,
		alternateName: author.alternateName,
		url: absolute(site, author.aboutUrl),
		image: absolute(site, author.photoUrl),
		jobTitle: author.jobTitle,
		description: author.shortBio,
		address: { '@type': 'PostalAddress', ...author.address },
		// Facts shown on the About page
		alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
		knowsLanguage: languages.map((language) => language.name),
		knowsAbout: author.knowsAbout,
		hasCredential: author.credentials.map((cert) => ({
			'@type': 'EducationalOccupationalCredential',
			name: cert.name,
			...(cert.url ? { url: cert.url } : {}),
			recognizedBy: { '@type': 'Organization', name: cert.issuer },
		})),
		sameAs: [author.linkedinUrl],
	};
}

// Author reference used by posts and case studies (the Person node is in the same graph)
export const authorRef = (site: URL | undefined) => ({ '@id': ids(site).person });