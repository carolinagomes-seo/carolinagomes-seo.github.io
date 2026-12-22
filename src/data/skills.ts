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
			'Otimização de sites e conteúdos para ampliar a visibilidade orgânica nos mecanismos de busca e a presença em respostas geradas por IA.',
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
			'Estratégias para fortalecer a autoridade e a presença digital de marcas por meio de backlinks, menções na mídia e parcerias estratégicas.',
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
			'Aplicação de inteligência artificial e automação para otimizar processos, agilizar tarefas e aumentar a eficiência das operações de SEO.',
		items: ['Claude Code', 'Python (openpyxl)', 'Engenharia de prompts', 'ChatGPT', 'Gemini', 'Perplexity'],
	},
	{
		title: 'Ferramentas e análise de dados',
		description:
			'Plataformas utilizadas em pesquisas de palavras-chave, análises de concorrência, acompanhamento de resultados e elaboração de relatórios.',
		items: ['Ahrefs', 'Semrush', 'Google Search Console', 'Google Analytics', 'Excel'],
	},
];

export const LEARNING: SkillArea = {
	title: 'Currently learning',
	description: 'Where I am investing my study time right now.',
	items: ['Technical SEO', 'SQL', 'BigQuery', 'Looker Studio'],
};

const LEARNING_PT: SkillArea[] = undefined as never;
