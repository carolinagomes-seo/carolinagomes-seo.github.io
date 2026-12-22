import { getCollection, type CollectionEntry } from 'astro:content';

export type Locale = 'en' | 'pt';
export type CaseStudy = CollectionEntry<'caseStudies'> | CollectionEntry<'caseStudiesPt'>;

export const CASE_TYPES = {
	professional: 'Professional',
	course: 'Course',
	personal: 'Personal',
} as const;

export const CASE_TYPES_PT = {
	professional: 'Profissionais',
	course: 'De curso',
	personal: 'Pessoais',
} as const;

// Label used on a case study's own page
export const CASE_TYPE_LONG = {
	professional: 'Professional work',
	course: 'Course project',
	personal: 'Personal project',
} as const;

export const CASE_TYPE_LONG_PT = {
	professional: 'Experiência profissional',
	course: 'Projeto de curso',
	personal: 'Projeto pessoal',
} as const;

export const getCaseTypes = (locale: Locale = 'en') => (locale === 'pt' ? CASE_TYPES_PT : CASE_TYPES);

export const getCaseTypeLong = (locale: Locale = 'en') => (locale === 'pt' ? CASE_TYPE_LONG_PT : CASE_TYPE_LONG);

// A case study gets its own page only when it has a written body
export const hasPage = (entry: CaseStudy) => Boolean(entry.body?.trim());

export const caseUrl = (entry: CaseStudy, locale: Locale = 'en') =>
	locale === 'pt' ? `/pt/case-studies/${entry.id}/` : `/case-studies/${entry.id}/`;

// Published (non-draft) case studies in display order
export async function getCaseStudies(locale: Locale = 'en'): Promise<CaseStudy[]> {
	const collection = locale === 'pt' ? 'caseStudiesPt' : 'caseStudies';
	const entries = await getCollection(collection, ({ data }) => !data.draft);
	return entries.sort((a, b) => a.data.order - b.data.order);
}
