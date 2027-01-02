export interface ToolCard {
	id: string;
	category: string;
	mode: string;
	name: string;
	description: string;
	href: string;
}

export interface UpcomingTool {
	name: string;
	area: string;
}

export const TOOLS_DATA: Record<
	'en' | 'pt',
	{
		title: string;
		seoTitle: string;
		description: string;
		intro: string;
		openLabel: string;
		activeHeading: string;
		activeIntro: string;
		moreHeading: string;
		moreIntro: string;
		planTitle: string;
		planDescription: string;
		planHref: string;
		planCta: string;
		roadmapHeading: string;
		roadmapIntro: string;
		tools: ToolCard[];
		upcoming: UpcomingTool[];
	}
> = {
	en: {
		title: 'Free SEO & GEO Tools',
		seoTitle: 'Free SEO & GEO Tools',
		description:
			'Free, lightweight SEO and GEO tools built by Carolina Gomes: AI Readiness Scanner, Google SERP Simulator, and Rel Attribute Builder.',
		intro:
			'Practical utilities built for day-to-day SEO, off-page QA, and AI search checks. No signup, no paywall—just the checks I actually run.',
		openLabel: 'Open tool',
		activeHeading: 'Available tools',
		activeIntro: 'Three core utilities live now, covering technical GEO, on-page snippets, and link attributes.',
		moreHeading: 'Interactive guide',
		moreIntro: 'Also available on the blog as an interactive planning workflow.',
		planTitle: 'Quick SEO Plan Builder',
		planDescription:
			'Choose your goal, site stage, and weekly hours to generate a tailored 4-week SEO checklist and printable PDF.',
		planHref: '/blog/quick-seo-plan-builder/',
		planCta: 'Open plan builder',
		roadmapHeading: 'In progress',
		roadmapIntro: 'Additional utilities planned as this toolbox grows.',
		tools: [
			{
				id: 'ai-readiness',
				category: 'GEO & Technical',
				mode: 'Live URL check',
				name: 'AI Readiness Scanner',
				description:
					'Check whether a URL allows AI search crawlers in robots.txt and exposes clean HTML, canonical, headings, and JSON-LD.',
				href: '/tools/ai-readiness-scanner/',
			},
			{
				id: 'serp-simulator',
				category: 'On-page SEO',
				mode: 'Runs in browser',
				name: 'SERP Snippet Simulator',
				description:
					'Preview how your title tag and meta description render on Google desktop and mobile with real pixel-width measurement.',
				href: '/tools/serp-simulator/',
			},
			{
				id: 'rel-builder',
				category: 'Off-page SEO',
				mode: 'Runs in browser',
				name: 'Link Rel Attribute Builder & Validator',
				description:
					'Generate compliant rel="sponsored", rel="ugc", and rel="nofollow" link tags or paste live HTML to inspect existing attributes.',
				href: '/tools/rel-attribute-builder/',
			},
		],
		upcoming: [
			{ name: 'Hreflang Tag & Sitemap Generator', area: 'International SEO' },
			{ name: 'Backlink & Anchor CSV Auditor', area: 'Off-page SEO' },
			{ name: 'Backlink Vetting Scorecard', area: 'Link building' },
		],
	},
	pt: {
		title: 'Ferramentas gratuitas de SEO e GEO',
		seoTitle: 'Ferramentas gratuitas de SEO e GEO',
		description:
			'Ferramentas gratuitas de SEO e GEO criadas por Carolina Gomes: Scanner de prontidão para IA, Simulador de SERP e Gerador de atributos rel.',
		intro:
			'Utilitários objetivos para rotina de SEO técnico, revisão off-page e checagem para busca com IA. Sem cadastro e sem limite artificial.',
		openLabel: 'Abrir ferramenta',
		activeHeading: 'Ferramentas disponíveis',
		activeIntro: 'Três utilitários publicados nesta primeira versão, cobrindo GEO técnico, snippets e atributos de links.',
		moreHeading: 'Guia interativo',
		moreIntro: 'Também disponível no blog como roteiro interativo de execução.',
		planTitle: 'Gerador de plano de SEO rápido',
		planDescription:
			'Escolha objetivo, estágio do site e horas semanais para montar um plano de 4 semanas com checklist gratuito em PDF.',
		planHref: '/pt/blog/plano-de-seo-rapido/',
		planCta: 'Abrir gerador de plano',
		roadmapHeading: 'Em desenvolvimento',
		roadmapIntro: 'Próximos utilitários previstos para ampliar esta caixa de ferramentas.',
		tools: [
			{
				id: 'ai-readiness',
				category: 'GEO e técnico',
				mode: 'Consulta ao vivo',
				name: 'Scanner de prontidão para IA',
				description:
					'Verifica se uma URL libera crawlers de IA no robots.txt e entrega HTML limpo, canonical, headings e dados estruturados.',
				href: '/pt/ferramentas/scanner-prontidao-ia/',
			},
			{
				id: 'serp-simulator',
				category: 'SEO on-page',
				mode: 'Local no navegador',
				name: 'Simulador de SERP',
				description:
					'Pré-visualize title tag e meta description no Google desktop e mobile com medição real de largura em pixels.',
				href: '/pt/ferramentas/simulador-serp/',
			},
			{
				id: 'rel-builder',
				category: 'SEO off-page',
				mode: 'Local no navegador',
				name: 'Gerador e validador de atributos rel',
				description:
					'Monte tags <a> com rel="sponsored", rel="ugc" e rel="nofollow" ou cole um trecho HTML para auditar links publicados.',
				href: '/pt/ferramentas/gerador-atributos-rel/',
			},
		],
		upcoming: [
			{ name: 'Gerador de tags hreflang e sitemap', area: 'SEO internacional' },
			{ name: 'Auditor de backlinks e âncoras (CSV)', area: 'SEO off-page' },
			{ name: 'Calculadora de avaliação de backlinks', area: 'Link building' },
		],
	},
};