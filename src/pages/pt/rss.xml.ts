import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE } from '../../consts';
import { getPosts } from '../../utils/posts';

const SITE_DESCRIPTION_PT =
	'Portfólio de Ana Carolina Gomes, especialista em SEO e GEO: projetos, habilidades e guias práticos sobre SEO, autoridade de marca e busca com IA.';

export async function GET(context: APIContext) {
	const posts = await getPosts('pt');
	return rss({
		title: `${SITE_TITLE} (PT-BR)`,
		description: SITE_DESCRIPTION_PT,
		site: context.site!,
		xmlns: { atom: 'http://www.w3.org/2005/Atom' },
		customData: [
			'<language>pt-br</language>',
			`<atom:link href="${new URL('pt/rss.xml', context.site!)}" rel="self" type="application/rss+xml" />`,
		].join(''),
		items: posts.map(({ id, data: { title, description, pubDate } }) => ({
			title,
			description,
			pubDate,
			link: `/pt/blog/${id}/`,
		})),
	});
}