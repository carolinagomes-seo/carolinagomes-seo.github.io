/* Quick SEO plan builder (EN and PT-BR).
   Renders into <div id="seo-plan-builder"></div>. The language comes from <html lang="...">:
   anything starting with "pt" uses Portuguese, everything else uses English.
   Data, styles and behavior all live in this one file. Colors use the site's CSS variables. */
(function () {
	var root = document.getElementById('seo-plan-builder');
	if (!root) return;

	var lang = (document.documentElement.lang || 'en').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
	var IMG = '/images/seo-plan/';

	var UI = {
		en: {
			q1: 'What do you want SEO to do for you?',
			q2: 'How established is your site?',
			q3: 'How much time can you give each week?',
			build: 'Build my plan',
			hint: 'Pick one option in each step to unlock the button.',
			planTitle: 'Your 4 week SEO plan',
			perWeek: ' per week',
			week: 'Week',
			copy: 'Copy my plan',
			pdf: 'Download the checklist (PDF)',
			pdfHref: '/downloads/quick-seo-checklist.pdf',
			copied: 'Plan copied. Paste it into your notes or task app.',
			copyFail: 'Could not copy. Select the plan and copy it by hand.',
			plainTitle: 'My 4 week SEO plan',
		},
		pt: {
			q1: 'O que você quer que o SEO faça por você?',
			q2: 'Em que estágio está o seu site?',
			q3: 'Quanto tempo você tem por semana?',
			build: 'Montar meu plano',
			hint: 'Escolha uma opção em cada passo para liberar o botão.',
			planTitle: 'Seu plano de SEO de 4 semanas',
			perWeek: ' por semana',
			week: 'Semana',
			copy: 'Copiar meu plano',
			pdf: 'Baixar o checklist (PDF)',
			pdfHref: '/downloads/checklist-seo-rapida.pdf',
			copied: 'Plano copiado. Cole nas suas anotações ou no seu app de tarefas.',
			copyFail: 'Não foi possível copiar. Selecione o plano e copie manualmente.',
			plainTitle: 'Meu plano de SEO de 4 semanas',
		},
	}[lang];

	var goals = [
		{ id: 'local', img: 'goal-local.svg',
			en: ['Get found locally', 'Customers near you search on Google and Maps.'],
			pt: ['Ser encontrado na sua região', 'Clientes perto de você pesquisam no Google e no Maps.'] },
		{ id: 'sell', img: 'goal-sell.svg',
			en: ['Sell products online', 'Shoppers search for what you sell.'],
			pt: ['Vender produtos online', 'Compradores pesquisam o que você vende.'] },
		{ id: 'leads', img: 'goal-leads.svg',
			en: ['Get leads or clients', 'People look for a service like yours.'],
			pt: ['Gerar leads ou clientes', 'As pessoas procuram um serviço como o seu.'] },
		{ id: 'brand', img: 'goal-brand.svg',
			en: ['Build my brand', 'People search for you or your expertise.'],
			pt: ['Fortalecer minha marca', 'As pessoas pesquisam por você ou pela sua área de atuação.'] },
	];
	var stages = [
		{ id: 'new',
			en: ['New site', 'Under 6 months old or barely indexed.'],
			pt: ['Site novo', 'Menos de 6 meses ou quase sem páginas indexadas.'] },
		{ id: 'live',
			en: ['Established site', 'Already has pages and some traffic.'],
			pt: ['Site já no ar', 'Já tem páginas publicadas e algum tráfego.'] },
	];
	var times = [
		{ id: '1', limit: 2,
			en: ['1 hour', 'Per week. Only the essentials.'],
			pt: ['1 hora', 'Por semana. Só o essencial.'] },
		{ id: '3', limit: 4,
			en: ['3 hours', 'Per week. A solid pace.'],
			pt: ['3 horas', 'Por semana. Um bom ritmo.'] },
		{ id: '5', limit: 7,
			en: ['5+ hours', 'Per week. The full plan.'],
			pt: ['5 horas ou mais', 'Por semana. O plano completo.'] },
	];

	// Each week lists tasks in priority order. A task shows up when it has no filter,
	// or when its goal or stage matches the choices. Fewer hours means fewer tasks per week.
	var weeks = [
		{
			en: 'Set up the foundation',
			pt: 'Montar a base',
			tasks: [
				{ en: 'Verify your site in Google Search Console and Bing Webmaster Tools.',
					pt: 'Verifique seu site no Google Search Console e no Bing Webmaster Tools.' },
				{ stage: 'new', en: "Check that robots.txt or a noindex tag isn't blocking anything important.",
					pt: 'Confira se o robots.txt ou uma tag noindex não está bloqueando nada importante.' },
				{ stage: 'live', en: 'Open the Pages report in Search Console and fix the biggest indexing issue.',
					pt: 'Abra o relatório de Páginas no Search Console e corrija o maior problema de indexação.' },
				{ goal: 'local', en: 'Claim or create your Google Business Profile.',
					pt: 'Reivindique ou crie seu Perfil da Empresa no Google.' },
				{ goal: 'brand', en: 'Google your own name and note what shows up on page one.',
					pt: 'Pesquise seu próprio nome no Google e anote o que aparece na primeira página.' },
				{ goal: 'sell', en: 'Make sure product and category pages can be crawled.',
					pt: 'Garanta que as páginas de produto e de categoria possam ser rastreadas.' },
				{ goal: 'leads', en: 'Make sure your contact page and form work well on a phone.',
					pt: 'Garanta que a página de contato e o formulário funcionem bem no celular.' },
				{ en: 'Submit your sitemap and confirm your key pages are indexed.',
					pt: 'Envie o sitemap e confirme que as páginas principais estão indexadas.' },
				{ en: 'Run PageSpeed Insights on your home page and fix the top mobile issue.',
					pt: 'Rode o PageSpeed Insights na home e corrija o principal problema no celular.' },
				{ en: 'Confirm your site uses HTTPS and has one version of each URL.',
					pt: 'Confirme que o site usa HTTPS e tem uma única versão de cada URL.' },
			],
		},
		{
			en: 'Pick keywords and fix key pages',
			pt: 'Escolher palavras-chave e ajustar as páginas principais',
			tasks: [
				{ en: 'List 5 to 10 phrases your audience searches for.',
					pt: 'Liste de 5 a 10 termos que seu público pesquisa.' },
				{ goal: 'local', en: 'Add your city or neighborhood to titles, headings and footer.',
					pt: 'Inclua sua cidade ou bairro nas title tags, nos títulos das páginas e no rodapé.' },
				{ goal: 'sell', en: 'Rewrite the titles and descriptions of your top 5 product or category pages.',
					pt: 'Reescreva as title tags e meta descriptions das 5 principais páginas de produto ou categoria.' },
				{ goal: 'leads', en: 'Create or improve one clear page for each main service.',
					pt: 'Crie ou melhore uma página clara para cada serviço principal.' },
				{ goal: 'brand', en: 'Write an About page with your full name, role, location and profile links.',
					pt: 'Escreva uma página Sobre com seu nome completo, cargo, localização e links dos seus perfis.' },
				{ en: 'Give each key page one main phrase, a unique title and a meta description.',
					pt: 'Defina uma palavra-chave principal, uma title tag única e uma meta description para cada página-chave.' },
				{ stage: 'live', en: 'In Search Console, find queries in positions 8 to 20 and work them into the matching pages.',
					pt: 'No Search Console, encontre as consultas nas posições 8 a 20 e inclua esses termos nas páginas correspondentes.' },
				{ stage: 'new', en: 'Use one H1 per page and short, descriptive URLs.',
					pt: 'Use um H1 por página e URLs curtas e descritivas.' },
			],
		},
		{
			en: 'Publish helpful content',
			pt: 'Publicar conteúdo útil',
			tasks: [
				{ en: 'Publish one page or post that answers a real question your audience asks.',
					pt: 'Publique uma página ou um post que responda a uma dúvida real do seu público.' },
				{ goal: 'local', en: 'Add 3 to 5 photos and your opening hours to your Google Business Profile.',
					pt: 'Adicione de 3 a 5 fotos e o horário de funcionamento ao seu Perfil da Empresa.' },
				{ goal: 'sell', en: 'Add a short FAQ and clear specs to your best selling product page.',
					pt: 'Adicione um FAQ curto e especificações claras à página do seu produto mais vendido.' },
				{ goal: 'leads', en: 'Publish a case study or testimonial with real results.',
					pt: 'Publique um estudo de caso ou depoimento com resultados reais.' },
				{ goal: 'brand', en: 'Publish a post that draws on your own experience, with a real example.',
					pt: 'Publique um post baseado na sua própria experiência, com um exemplo real.' },
				{ en: 'Link to the new content from 3 related pages.',
					pt: 'Linke o novo conteúdo a partir de 3 páginas relacionadas.' },
				{ stage: 'live', en: 'Refresh an older page that still gets impressions.',
					pt: 'Atualize uma página antiga que ainda recebe impressões.' },
				{ stage: 'new', en: 'Plan 4 more topics from the questions you collected.',
					pt: 'Planeje mais 4 temas a partir das perguntas que você reuniu.' },
				{ en: 'Add descriptive alt text to the images on your key pages.',
					pt: 'Adicione texto alternativo descritivo às imagens das páginas principais.' },
			],
		},
		{
			en: 'Earn trust and measure',
			pt: 'Ganhar confiança e medir',
			tasks: [
				{ en: 'Write down your starting numbers: clicks, impressions and average position.',
					pt: 'Anote seus números iniciais: cliques, impressões e posição média.' },
				{ goal: 'local', en: 'Ask 3 happy customers for a Google review and reply to each one.',
					pt: 'Peça a 3 clientes satisfeitos uma avaliação no Google e responda a cada uma.' },
				{ goal: 'sell', en: 'Add Product structured data to your main product pages.',
					pt: 'Adicione dados estruturados de Product às principais páginas de produto.' },
				{ goal: 'leads', en: 'Share your case study where your clients spend time, like LinkedIn or niche communities.',
					pt: 'Divulgue seu estudo de caso onde seus clientes estão, como LinkedIn ou comunidades do seu nicho.' },
				{ goal: 'brand', en: 'Add Person structured data and sameAs links to your site.',
					pt: 'Adicione dados estruturados de Person e links sameAs ao seu site.' },
				{ en: 'Ask 3 people or partners you know to link to your site.',
					pt: 'Peça a 3 pessoas ou parceiros que você conhece para apontarem um link para o seu site.' },
				{ en: 'Use the same name, role and site link on all your profiles.',
					pt: 'Use o mesmo nome, cargo e link do site em todos os seus perfis.' },
				{ stage: 'live', en: 'Compare this month with last month and note which pages grew.',
					pt: 'Compare este mês com o anterior e anote quais páginas cresceram.' },
				{ stage: 'new', en: 'Look for one guest post or podcast opportunity in your niche.',
					pt: 'Procure uma oportunidade de guest post ou podcast no seu nicho.' },
				{ en: 'Schedule a 30 minute monthly review of your numbers.',
					pt: 'Agende uma revisão mensal de 30 minutos dos seus números.' },
			],
		},
	];

	var css =
		'.spb{margin:32px 0;padding:24px;border-radius:20px;background:var(--surface,#efeeeb);color:var(--ink,#1f1f1f);font-size:16px;line-height:1.5}' +
		'.spb *{box-sizing:border-box}' +
		'.spb fieldset{margin:0 0 24px;padding:0;border:0;min-width:0}' +
		'.spb legend{margin:0 0 12px;padding:0;font-size:18px;font-weight:600;letter-spacing:-0.01em}' +
		'.spb .spb-step{display:inline-block;margin-right:8px;color:var(--meta,#5a5a5a);font-weight:500}' +
		'.spb .spb-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}' +
		'.spb .spb-opt{position:relative}' +
		'.spb .spb-opt input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}' +
		'.spb .spb-card{display:flex;flex-direction:column;gap:4px;height:100%;padding:14px;border:2px solid transparent;border-radius:14px;background:#fff;transition:border-color .15s}' +
		'.spb .spb-card img{display:block;width:100%;height:auto;margin-bottom:8px;border-radius:8px}' +
		'.spb .spb-card strong{font-size:16px;font-weight:600}' +
		'.spb .spb-card span{color:var(--muted,#5a5a5a);font-size:14px;line-height:1.4}' +
		'.spb .spb-opt:hover .spb-card{border-color:var(--line,#d6d4ce)}' +
		'.spb .spb-opt input:checked + .spb-card{border-color:#2f6f5e}' +
		'.spb .spb-opt input:focus-visible + .spb-card{outline:3px solid #2f6f5e;outline-offset:2px}' +
		'.spb .spb-btn{display:inline-block;padding:12px 22px;border:0;border-radius:999px;background:#1f1f1f;color:#fff;font:inherit;font-weight:600;cursor:pointer;text-decoration:none}' +
		'.spb .spb-btn:hover{background:#2f6f5e}' +
		'.spb .spb-btn[disabled]{opacity:.4;cursor:not-allowed;background:#1f1f1f}' +
		'.spb .spb-btn.spb-ghost{background:transparent;color:inherit;border:2px solid #1f1f1f}' +
		'.spb .spb-btn.spb-ghost:hover{background:#1f1f1f;color:#fff}' +
		'.spb .spb-hint{margin:8px 0 0;color:var(--meta,#5a5a5a);font-size:14px}' +
		'.spb .spb-out{margin-top:28px}' +
		'.spb .spb-out h3{margin:0 0 4px;font-size:22px;font-weight:500;letter-spacing:-0.02em}' +
		'.spb .spb-sum{margin:0 0 16px;color:var(--muted,#5a5a5a)}' +
		'.spb .spb-week{margin:0 0 12px;padding:16px;border-radius:14px;background:#fff}' +
		'.spb .spb-week h4{margin:0 0 8px;font-size:16px;font-weight:600}' +
		'.spb .spb-week h4 span{color:#2f6f5e}' +
		'.spb .spb-week ul{margin:0;padding:0;list-style:none}' +
		'.spb .spb-week li{margin:0}' +
		'.spb .spb-week label{display:flex;gap:10px;align-items:flex-start;padding:6px 0;cursor:pointer}' +
		'.spb .spb-week input{flex:none;width:18px;height:18px;margin:3px 0 0;accent-color:#2f6f5e}' +
		'.spb .spb-week input:checked + span{color:var(--meta,#5a5a5a);text-decoration:line-through}' +
		'.spb .spb-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:16px}' +
		'.spb .spb-status{margin:8px 0 0;color:#2f6f5e;font-size:14px;min-height:21px}' +
		'@media (max-width:767px){.spb{padding:16px}}';

	var style = document.createElement('style');
	style.textContent = css;
	document.head.appendChild(style);

	function esc(s) {
		return String(s).replace(/[&<>"]/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
		});
	}

	function group(name, step, legend, items, withImg) {
		var cards = items
			.map(function (o) {
				var t = o[lang];
				return (
					'<label class="spb-opt">' +
					'<input type="radio" name="' + name + '" value="' + o.id + '">' +
					'<span class="spb-card">' +
					(withImg ? '<img src="' + IMG + o.img + '" alt="" width="160" height="100" loading="lazy">' : '') +
					'<strong>' + esc(t[0]) + '</strong><span>' + esc(t[1]) + '</span></span></label>'
				);
			})
			.join('');
		return '<fieldset><legend><span class="spb-step">' + step + '</span>' + esc(legend) + '</legend><div class="spb-grid">' + cards + '</div></fieldset>';
	}

	root.innerHTML =
		'<div class="spb">' +
		'<form novalidate>' +
		group('goal', '1.', UI.q1, goals, true) +
		group('stage', '2.', UI.q2, stages, false) +
		group('time', '3.', UI.q3, times, false) +
		'<button type="submit" class="spb-btn" disabled>' + esc(UI.build) + '</button>' +
		'<p class="spb-hint">' + esc(UI.hint) + '</p>' +
		'</form>' +
		'<div class="spb-out" aria-live="polite"></div>' +
		'</div>';

	var form = root.querySelector('form');
	var btn = root.querySelector('.spb-btn');
	var hint = root.querySelector('.spb-hint');
	var out = root.querySelector('.spb-out');
	var lastPlain = '';

	function val(name) {
		var el = form.querySelector('input[name="' + name + '"]:checked');
		return el ? el.value : null;
	}
	function find(list, id) {
		return list.filter(function (x) { return x.id === id; })[0];
	}

	form.addEventListener('change', function () {
		var ready = val('goal') && val('stage') && val('time');
		btn.disabled = !ready;
		hint.style.display = ready ? 'none' : '';
	});

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		var goal = val('goal'), stage = val('stage'), time = val('time');
		if (!goal || !stage || !time) return;
		var limit = find(times, time).limit;

		var plain = [];
		var html = weeks
			.map(function (w, i) {
				var tasks = w.tasks
					.filter(function (t) {
						return (!t.goal && !t.stage) || t.goal === goal || t.stage === stage;
					})
					.slice(0, limit);
				plain.push(UI.week + ' ' + (i + 1) + ': ' + w[lang]);
				tasks.forEach(function (t) { plain.push('- [ ] ' + t[lang]); });
				plain.push('');
				return (
					'<div class="spb-week"><h4><span>' + UI.week + ' ' + (i + 1) + '.</span> ' + esc(w[lang]) + '</h4><ul>' +
					tasks.map(function (t) {
						return '<li><label><input type="checkbox"><span>' + esc(t[lang]) + '</span></label></li>';
					}).join('') +
					'</ul></div>'
				);
			})
			.join('');

		var summary =
			find(goals, goal)[lang][0] + ' · ' + find(stages, stage)[lang][0] + ' · ' + find(times, time)[lang][0] + UI.perWeek;
		lastPlain = UI.plainTitle + ' (' + summary + ')\n\n' + plain.join('\n');

		out.innerHTML =
			'<h3>' + esc(UI.planTitle) + '</h3>' +
			'<p class="spb-sum">' + esc(summary) + '</p>' +
			html +
			'<div class="spb-actions">' +
			'<button type="button" class="spb-btn spb-copy">' + esc(UI.copy) + '</button>' +
			'<a class="spb-btn spb-ghost" href="' + UI.pdfHref + '" download>' + esc(UI.pdf) + '</a>' +
			'</div>' +
			'<p class="spb-status" role="status"></p>';

		out.scrollIntoView({ behavior: 'smooth', block: 'start' });
	});

	out.addEventListener('click', function (e) {
		if (!e.target.classList || !e.target.classList.contains('spb-copy')) return;
		var status = out.querySelector('.spb-status');
		function done(ok) {
			status.textContent = ok ? UI.copied : UI.copyFail;
		}
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(lastPlain).then(function () { done(true); }, function () { done(false); });
		} else {
			done(false);
		}
	});
})();