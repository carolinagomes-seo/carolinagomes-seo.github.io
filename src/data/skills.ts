// Skills page data, also used for the Person schema in BaseHead.astro (knowsAbout, hasCredential)

export interface SkillArea {
	title: string;
	description: string;
	items: string[];
}

export interface Certification {
	name: string;
	issuer: string;
	year: string;
	// Certificate verification link. Rows without a URL show as plain text (no "View certificate").
	url?: string;
}

export const SKILL_AREAS: SkillArea[] = [
	{
		title: 'SEO and GEO',
		description: 'Making content easy to find, understand and cite, for search engines and AI answers.',
		items: [
			'On-page SEO',
			'Keyword research and search intent',
			'Schema markup (JSON-LD)',
			'Generative Engine Optimization (GEO)',
			'Answer Engine Optimization (AEO)',
			'Google AI Overviews',
		],
	},
	{
		title: 'Authority and Digital PR',
		description: 'Building brand authority through links, media coverage and long-term partnerships.',
		items: [
			'Link building',
			'Digital PR',
			'Outreach',
			'Partner negotiation',
			'Competitive backlink analysis',
			'Content briefs',
		],
	},
	{
		title: 'AI and automation',
		description: 'Building workflows that make SEO operations faster, more consistent and safer.',
		items: ['Claude Code', 'Python (openpyxl)', 'Prompt engineering', 'ChatGPT', 'Gemini', 'Perplexity'],
	},
	{
		title: 'Tools and analytics',
		description: 'The platforms I use day to day for research, tracking and reporting.',
		items: ['Ahrefs', 'Semrush', 'Google Search Console', 'Google Analytics', 'Excel'],
	},
];

const SKILL_AREAS_PT: SkillArea[] = [
	{
		title: 'SEO e GEO',
		description:
			'Otimização de sites e conteúdos para aumentar a visibilidade nos mecanismos de busca e as chances de aparecer nas respostas geradas por IA.',
		items: [
			'SEO on-page',
			'Pesquisa de palavras-chave e intenção de busca',
			'Dados estruturados (JSON-LD)',
			'GEO (Generative Engine Optimization)',
			'AEO (Answer Engine Optimization)',
			'Google AI Overviews',
		],
	},
	{
		title: 'Autoridade de marca e Digital PR',
		description:
			'Estratégias para fortalecer a presença e a autoridade de marcas na web, conquistando backlinks, menções na mídia e parcerias relevantes.',
		items: [
			'Link building',
			'Digital PR',
			'Outreach e prospecção de veículos de mídia',
			'Negociação e relacionamento com parceiros',
			'Análise de perfis de backlinks',
			'Briefings de conteúdo',
		],
	},
	{
		title: 'IA e automação',
		description:
			'Uso de inteligência artificial e automação para simplificar processos, otimizar tarefas e tornar as operações de SEO mais eficientes.',
		items: ['Claude Code', 'Python (openpyxl)', 'Engenharia de prompts', 'ChatGPT', 'Gemini', 'Perplexity'],
	},
	{
		title: 'Ferramentas e análise de dados',
		description:
			'Plataformas que utilizo para pesquisa de palavras-chave, análise de concorrentes, monitoramento de desempenho e geração de relatórios.',
		items: ['Ahrefs', 'Semrush', 'Google Search Console', 'Google Analytics', 'Excel'],
	},
];

export const LEARNING: SkillArea = {
	title: 'Currently learning',
	description: 'Where I am investing my study time right now.',
	items: ['Technical SEO', 'SQL', 'BigQuery', 'Looker Studio'],
};

const LEARNING_PT: SkillArea = {
	title: 'Em desenvolvimento',
	description: 'Conhecimentos que estou aprofundando atualmente para ampliar minha atuação em SEO e análise de dados.',
	items: ['SEO técnico', 'SQL', 'BigQuery', 'Looker Studio'],
};

export const CERTIFICATIONS_INTRO = {
	title: 'Certifications',
	description: 'Courses completed.',
};

const CERTIFICATIONS_INTRO_PT = {
	title: 'Certificações e cursos',
	description: 'Cursos e especializações que complementam minha experiência em SEO, Digital PR e inteligência artificial.',
};

export const CERTIFICATIONS: Certification[] = [
	{
		name: 'GenAI for SEO: A Hands-On Playbook',
		issuer: 'IBM',
		year: '2026',
		url: 'https://www.coursera.org/account/accomplishments/verify/QT4B6JBXIM1C',
	},
	{ name: 'Mastering Digital PR with Brian Dean', issuer: 'Semrush', year: '2025' },
	{ name: 'Content Optimization Masterclass', issuer: 'Surfer', year: '2025' },
];

export function getSkillAreas(locale: 'en' | 'pt' = 'en'): SkillArea[] {
	return locale === 'pt' ? SKILL_AREAS_PT : SKILL_AREAS;
}

export function getLearning(locale: 'en' | 'pt' = 'en'): SkillArea {
	return locale === 'pt' ? LEARNING_PT : LEARNING;
}

export function getCertificationsIntro(locale: 'en' | 'pt' = 'en') {
	return locale === 'pt' ? CERTIFICATIONS_INTRO_PT : CERTIFICATIONS_INTRO;
}
