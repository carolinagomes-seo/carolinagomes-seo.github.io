// The author: one source for the visible byline, author box and the Person schema
import portrait from '../assets/ana-carolina-gomes-color.jpg';
import { CERTIFICATIONS, SKILL_AREAS, getSkillAreas } from './skills';

export type Locale = 'en' | 'pt';

export const AUTHOR = {
	name: 'Ana Carolina Gomes',
	// Short brand name. Always in full, never shortened to "Carolina"
	alternateName: 'Carolina Gomes',
	jobTitle: 'SEO & GEO Specialist',
	location: 'Belo Horizonte, Brazil',
	address: { addressLocality: 'Belo Horizonte', addressRegion: 'Minas Gerais', addressCountry: 'BR' },
	shortBio:
		'Nearly four years of hands-on SEO across content, on-page, and off-page in competitive international markets—focused on link building, Digital PR, and AI search visibility.',
	photo: portrait,
	// Stable copy of the photo in public/ for the Person schema (the /_astro/ path changes with each build)
	photoUrl: '/ana-carolina-gomes.jpg',
	aboutUrl: '/about/',
	caseStudiesUrl: '/case-studies/',
	email: 'contato.carolpss@gmail.com',
	linkedinUrl: 'https://www.linkedin.com/in/anacpsg',
	cvUrl: '/Ana-Carolina-Gomes-CV.pdf',
	// From the Skills page data
	knowsAbout: [...new Set(SKILL_AREAS.flatMap((area) => [area.title, ...area.items]))],
	knowsLanguage: ['en', 'pt-BR'],
	credentials: CERTIFICATIONS,
};

const AUTHOR_PT = {
	...AUTHOR,
	jobTitle: 'Especialista em SEO e GEO',
	location: 'Belo Horizonte, Brasil',
	shortBio:
		'Quase quatro anos de atuação prática em SEO — passando por conteúdo, on-page e off-page em mercados internacionais competitivos, com foco em link building, Digital PR e visibilidade em busca com IA.',
	aboutUrl: '/pt/about/',
	caseStudiesUrl: '/pt/case-studies/',
	knowsAbout: [...new Set(getSkillAreas('pt').flatMap((area) => [area.title, ...area.items]))],
};

export function getAuthor(locale: Locale = 'en') {
	return locale === 'pt' ? AUTHOR_PT : AUTHOR;
}

// About page facts (desktop sidebar and mobile sections both read these).
// Dates are years only, no months and no "Present".
export const EXPERIENCE = [
	{ role: 'SEO Off-Page Specialist', company: 'International online media group', dates: '2024 – 2026' },
	{ role: 'Junior Off-Page Specialist', company: 'International online media group', dates: '2023 – 2024' },
	{ role: 'SEO Intern', company: 'GShield', dates: '2023' },
	{ role: 'Marketing Intern', company: 'BrunSker Tecnologia', dates: '2022' },
];

const EXPERIENCE_PT = [
	{ role: 'Especialista em SEO Off-Page', company: 'Grupo internacional de mídia online', dates: '2024 – 2026' },
	{ role: 'Especialista Júnior em SEO Off-Page', company: 'Grupo internacional de mídia online', dates: '2023 – 2024' },
	{ role: 'Estagiária de SEO', company: 'GShield', dates: '2023' },
	{ role: 'Estagiária de Marketing', company: 'BrunSker Tecnologia', dates: '2022' },
];

export function getExperience(locale: Locale = 'en') {
	return locale === 'pt' ? EXPERIENCE_PT : EXPERIENCE;
}

export const EDUCATION = {
	degree: 'Higher Education Degree (CST) in Marketing',
	school: 'Universidade Estácio de Sá',
	dates: '2022 – 2024',
};

const EDUCATION_PT = {
	degree: 'Tecnólogo (CST) em Marketing',
	school: 'Universidade Estácio de Sá',
	dates: '2022 – 2024',
};

export function getEducation(locale: Locale = 'en') {
	return locale === 'pt' ? EDUCATION_PT : EDUCATION;
}

export const LANGUAGES = [
	{ name: 'Portuguese', level: 'native' },
	{ name: 'English', level: 'C1' },
	{ name: 'Spanish', level: 'A1' },
];

const LANGUAGES_PT = [
	{ name: 'Português', level: 'nativo' },
	{ name: 'Inglês', level: 'C1' },
	{ name: 'Espanhol', level: 'A1' },
];

export function getLanguages(locale: Locale = 'en') {
	return locale === 'pt' ? LANGUAGES_PT : LANGUAGES;
}

// Schema ids (relative; SchemaGraph makes them absolute with Astro.site)
export const PERSON_ID = '/about/#person';
export const WEBSITE_ID = '/#website';
export const BLOG_ID = '/blog/#blog';