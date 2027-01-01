// Generates /llms.txt: a plain-text summary of the site for AI assistants and answer engines.
// Built from the same data as the pages (author, skills, case studies, posts), so it stays current.
import type { APIRoute } from 'astro';
import { AUTHOR, EDUCATION, LANGUAGES, getAuthor, getEducation, getLanguages } from '../data/author';
import { CERTIFICATIONS, SKILL_AREAS, getSkillAreas } from '../data/skills';
import { caseUrl, getCaseStudies, hasPage } from '../utils/cases';
import { getPosts, postUrl } from '../utils/posts';

export const GET: APIRoute = async ({ site }) => {
	const base = (site ?? new URL('https://carolinagomes-seo.github.io')).href.replace(/\/$/, '');

	const casesEn = (await getCaseStudies('en')).filter(hasPage);
	const postsEn = await getPosts('en');

	const authorPt = getAuthor('pt');
	const educationPt = getEducation('pt');
	const languagesPt = getLanguages('pt');
	const skillAreasPt = getSkillAreas('pt');
	const casesPt = (await getCaseStudies('pt')).filter(hasPage);
	const postsPt = await getPosts('pt');

	const lines = [
		`# ${AUTHOR.name} (${AUTHOR.alternateName})`,
		'',
		`> ${AUTHOR.name} is an ${AUTHOR.jobTitle} based in ${AUTHOR.location}. ${AUTHOR.shortBio}`,
		'',
		'Key facts:',
		'- Secured 250 to 300 high-authority links per quarter across international markets',
		'- Reduced the average cost per link by 25% through outreach and negotiation',
		'- Managed relationships with 20+ media and affiliate partners',
		`- Skill areas: ${SKILL_AREAS.map((area) => area.title).join(', ')}`,
		`- Certifications: ${CERTIFICATIONS.map((c) => `${c.name} (${c.issuer}, ${c.year})`).join('; ')}`,
		`- Education: ${EDUCATION.degree}, ${EDUCATION.school} (${EDUCATION.dates})`,
		`- Languages: ${LANGUAGES.map((l) => `${l.name} (${l.level})`).join(', ')}`,
		'',
		'## Pages (English)',
		'',
		`- [About](${base}/about/): background, approach, experience, education and languages`,
		`- [Case studies](${base}/case-studies/): professional work, course projects and personal builds`,
		`- [Skills](${base}/skills/): skill areas, tools and certifications`,
		`- [Blog](${base}/blog/): practical guides to SEO, GEO, link building and Digital PR`,
		`- [Contact](${base}/contact/): email and LinkedIn`,
	];

	if (casesEn.length > 0) {
		lines.push('', '## Case studies (English)', '');
		for (const entry of casesEn) {
			lines.push(`- [${entry.data.title}](${base}${caseUrl(entry, 'en')}): ${entry.data.description}`);
		}
	}

	if (postsEn.length > 0) {
		lines.push('', '## Blog (English)', '');
		for (const post of postsEn) {
			lines.push(`- [${post.data.title}](${base}${postUrl(post, 'en')}): ${post.data.description}`);
		}
	}

	lines.push(
		'',
		'## Português (PT-BR)',
		'',
		`> ${authorPt.name} é ${authorPt.jobTitle} em ${authorPt.location}. ${authorPt.shortBio}`,
		'',
		`- Áreas de atuação: ${skillAreasPt.map((area) => area.title).join(', ')}`,
		`- Formação: ${educationPt.degree}, ${educationPt.school} (${educationPt.dates})`,
		`- Idiomas: ${languagesPt.map((l) => `${l.name} (${l.level})`).join(', ')}`,
		'',
		'### Páginas (PT-BR)',
		'',
		`- [Início](${base}/pt/): resumo de atuação, projetos em destaque e artigos recentes`,
		`- [Sobre](${base}/pt/about/): trajetória, atuação prática, formação e idiomas`,
		`- [Projetos](${base}/pt/case-studies/): projetos profissionais, acadêmicos e pessoais`,
		`- [Habilidades](${base}/pt/skills/): áreas de atuação, ferramentas e certificações`,
		`- [Blog](${base}/pt/blog/): guias práticos sobre SEO, GEO, link building e Digital PR`,
		`- [Contato](${base}/pt/contact/): e-mail e LinkedIn`,
	);

	if (casesPt.length > 0) {
		lines.push('', '### Projetos (PT-BR)', '');
		for (const entry of casesPt) {
			lines.push(`- [${entry.data.title}](${base}${caseUrl(entry, 'pt')}): ${entry.data.description}`);
		}
	}

	if (postsPt.length > 0) {
		lines.push('', '### Blog (PT-BR)', '');
		for (const post of postsPt) {
			lines.push(`- [${post.data.title}](${base}${postUrl(post, 'pt')}): ${post.data.description}`);
		}
	}

	lines.push(
		'',
		'## Optional',
		'',
		`- [RSS Feed (English)](${base}/rss.xml)`,
		`- [RSS Feed (PT-BR)](${base}/pt/rss.xml)`,
		`- [LinkedIn](${AUTHOR.linkedinUrl})`,
		`- Email: ${AUTHOR.email}`,
		'',
	);

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};