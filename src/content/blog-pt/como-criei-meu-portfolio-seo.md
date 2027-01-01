---
title: 'Como construí um portfólio de SEO gratuito com Astro e GitHub Pages'
seoTitle: 'Portfólio de SEO gratuito com Astro'
description: 'Como construí meu portfólio de SEO em cinco dias por R$ 0 com Astro e GitHub Pages: 12 passos, erros corrigidos e a base de SEO, schema e GEO.'
pubDate: 2026-10-10
updatedDate: 2027-01-01
category: 'SEO técnico'
tags:
  - 'SEO técnico'
  - 'Astro'
  - 'GitHub Pages'
  - 'Dados estruturados'
  - 'GEO'
image: '../../assets/website-wireframe-sketches-black-and-white.jpg'
imageAlt: 'Foto em preto e branco de rascunhos de wireframe desenhados à mão para um layout de site desktop e duas telas de celular, sombreados em aquarela no papel'
imageCredit: 'Hal Gatewood no Unsplash'
imageCreditUrl: 'https://unsplash.com/pt-br/fotografias/esbocos-em-aquarela-de-layouts-de-sites-tZc3vjPCk-Q'
translationSlug: 'how-i-built-my-seo-portfolio-site'
---

Construí meu portfólio de SEO como um site estático em Astro, hospedado de graça no GitHub Pages e publicado automaticamente via GitHub Actions. O processo levou cinco dias, de 6 a 10 de outubro de 2026, incluindo a correção de erros de deploy e um rebranding completo. O custo total foi R$ 0.

Eu nunca tinha usado Node.js nem um gerador de sites estáticos antes desse projeto, então conduzi a implementação com o apoio do Claude Code. Abaixo, documento o passo a passo, as decisões técnicas, os erros que encontrei e o que faria diferente no site que está no ar agora em [carolinagomes-seo.github.io](/pt/).

> **Principais pontos**
>
> - Um site estático entrega controle total sobre SEO técnico sem custo de hospedagem.
> - Defina marca e endereço antes de escrever código: mudar de URL obriga a recomeçar o histórico no Search Console.
> - A maior parte dos erros veio de caminhos de pasta, nomenclatura e um arquivo salvo no diretório errado — não do código em si.
> - Pense no celular primeiro, com um objetivo claro para a primeira tela, em vez de apenas espremer o layout desktop.
> - Manter a mesma identidade de autora no texto, no JSON-LD e no LinkedIn ajuda buscadores e IAs a conectar seu trabalho a você.

| Projeto | Resumo rápido |
| :--- | :--- |
| **Stack** | Astro (template de blog), Git, GitHub, GitHub Actions, GitHub Pages, VS Code no Windows |
| **Tempo** | 5 dias (6 a 10 de outubro de 2026) |
| **Custo** | R$ 0 (sem domínio próprio, sem plano pago) |
| **Páginas** | Início, Sobre, Habilidades, Contato, Projetos e Blog |
| **Status** | No ar, indexado no Google e no Bing, em evolução contínua |

## Por que construí um site estático em vez de usar Wix ou Webflow?

Escolhi um site estático porque é gratuito, não exibe anúncios e me dá controle total sobre HTML, dados estruturados, sitemap e velocidade. Em um portfólio de SEO, esse controle faz parte da prova: o próprio site demonstra a execução técnica.

Havia também um segundo motivo. O [guia para iniciantes do Search Engine Land](https://searchengineland.com/guide/what-is-seo) destaca que uma das melhores formas de aprender SEO é montar o próprio site e testar hipóteses na prática. Eu queria um laboratório real para aplicar SEO técnico e GEO.

Veja como cada alternativa se saiu diante do que eu precisava:

| Plataforma | Custo inicial | Controle de SEO técnico | Por que descartei |
| :--- | :--- | :--- | :--- |
| Wix | Plano gratuito | Limitado | Exibe anúncios da plataforma e restringe ajustes no código |
| Squarespace | Apenas pago | Limitado | Não oferece plano gratuito |
| Webflow | Plano gratuito | Bom | Limita quantidade de páginas e não aceita domínio próprio no plano grátis |
| Google Sites | Gratuito | Muito limitado | Quase nenhum controle sobre schema, metadados ou HTML |
| **Site estático (Astro)** | **Gratuito** | **Total** | **Escolhido** |

A contrapartida existe: um site estático exige aprender algumas ferramentas de desenvolvimento. Se você só precisa colocar uma página institucional simples no ar rápido, um construtor visual resolve. Se quiser entender como um site funciona por baixo dos panos, um projeto estático ensina muito mais.

## Por que Astro e GitHub Pages em vez da Vercel?

Escolhi o Astro porque ele gera HTML estático limpo por padrão, e o GitHub Pages porque um portfólio estático não precisa de infraestrutura de servidor. O critério decisivo para a hospedagem não foi lista de recursos, e sim manter o endereço estável.

**Por que Astro:** as páginas chegam em HTML puro, que buscadores e crawlers de IA leem sem precisar executar JavaScript. Ele também traz integração nativa de sitemap e coleções de conteúdo (*content collections*), permitindo escrever artigos e projetos em Markdown. Cheguei a olhar Hugo e HTML puro, mas o template de blog do Astro entregou uma base funcional em minutos.

**Por que deixei a Vercel de lado:** Vercel, Netlify e Cloudflare Pages são excelentes, e a Vercel oferece extras como *preview deploys*, redirecionamentos e cabeçalhos customizados. Porém, quando cogitei migrar, o site já estava no ar no GitHub Pages. Trocar alteraria o endereço, obrigando a criar outra propriedade no Search Console e reiniciar a indexação do zero.

Para SEO, manter a URL estável pesa mais do que recursos extras de hospedagem.

Outras decisões tomadas logo no início:

| Decisão | O que escolhi | Alternativas | Motivo |
| :--- | :--- | :--- | :--- |
| Projetos | Coleção Markdown com campo de status | Páginas fixas no código | Novos projetos entram como texto; os inacabados aparecem como "em andamento" |
| Fonte | Hanken Grotesk auto-hospedada, com preload | Link do Google Fonts | Mesmo visual, uma requisição externa a menos e melhor Core Web Vitals |
| Marca | Carolina Gomes, SEO & Brand | ACmkt e siglas curtas | ACmkt conflitava com empresas existentes e as outras opções já estavam ocupadas |
| Endereço | carolinagomes-seo.github.io | Domínio próprio | Gratuito, com opção de conectar domínio próprio depois sem reconstruir |
| Posicionamento | Mercados internacionais competitivos | Foco em um único nicho | Destaca resultados reais sem limitar o portfólio a um só setor |

## O que você precisa antes de começar?

Você precisa de quatro ferramentas gratuitas: Node.js, Git, conta no GitHub e um editor de código. Não é obrigatório saber programar, mas você vai usar bastante o terminal.

- **[Node.js](https://nodejs.org/en):** roda o Astro localmente. Instalei a versão v24 LTS no Windows e pulei a opção de Docker.
- **[Git](https://git-scm.com/):** versiona as alterações e envia o código para o GitHub.
- **Conta no [GitHub](https://github.com/):** hospeda o repositório e publica o site no GitHub Pages. Escolha o nome de usuário com atenção, porque ele entra na URL.
- **[VS Code](https://code.visualstudio.com/):** editor gratuito com terminal integrado.

Antes de instalar qualquer coisa, feche dois pontos: nome da marca e URL final. Aprendi isso na prática, como detalho na seção de erros.

## Como construir e publicar um site Astro no GitHub Pages em 12 passos?

Você cria o projeto Astro, envia para um repositório com o seu nome de usuário no GitHub e configura o GitHub Actions para compilar e publicar a cada push. Estes foram os 12 passos que segui, da escolha da plataforma até o pedido de indexação. O [guia oficial de deploy no GitHub Pages do Astro](https://docs.astro.build/en/guides/deploy/github/) detalha os passos 4 a 7.

1. **Escolha a plataforma.** Comparei Wix, Squarespace, Webflow e site estático, e optei pelo Astro.
2. **Instale as ferramentas.** Node.js, Git e VS Code.
3. **Crie o projeto Astro.** No terminal, rode `npm create astro@latest`, escolha o template de blog e use `npm run dev` para visualizar localmente em `localhost:4321`.
4. **Crie o repositório no GitHub.** Use exatamente o nome `usuario.github.io` (com seu usuário real) para publicar o site na raiz do endereço, sem subpasta.
5. **Configure a URL do site.** Em `astro.config.mjs`, defina `site: 'https://usuario.github.io'` para gerar URLs canônicas e sitemap corretos.
6. **Adicione o workflow de deploy.** Crie `.github/workflows/deploy.yml` com a action oficial do Astro para recompilar e publicar automaticamente a cada push na branch `main`.
7. **Faça o push e ative o Pages via GitHub Actions.** Deixe o repositório público, acesse Settings → Pages e mude a origem (*Source*) para GitHub Actions. Meu primeiro deploy verde veio depois de corrigir o caminho do workflow e a versão do Node.
8. **Planeje a arquitetura.** Estruturei um cabeçalho fixo e seis páginas principais: Início, Sobre, Habilidades, Contato, Projetos e Blog, em estética minimalista preto e branco.
9. **Monte os projetos como coleção de conteúdo.** Cada projeto é um arquivo Markdown com estrutura padrão (desafio, estratégia, execução e resultados) e um campo de status para itens em andamento, evitando páginas vazias.
10. **Implemente SEO técnico e GEO.** JSON-LD conectado, imagem de compartilhamento, favicon, `robots.txt`, `llms.txt` gerado no build, fonte auto-hospedada e URLs com barra final (*trailing slash*).
11. **Publique o primeiro conteúdo.** O [projeto GreenSip](/pt/case-studies/greensip-mini-capstone/) e o artigo [*O que é SEO? Um guia simples e completo para iniciantes*](/pt/blog/o-que-e-seo/), com capa otimizada.
12. **Limpe o template e peça indexação.** Removi restos do template, enviei o sitemap no [Google Search Console](https://search.google.com/search-console/about?hl=pt-br), solicitei indexação e importei o site no [Bing Webmaster Tools](https://www.bing.com/webmasters/about).

Um detalhe que pareceu erro, mas não era: logo após enviar o sitemap, o Search Console exibiu "Não foi possível buscar" (*Couldn't fetch*). Propriedades novas costumam mostrar esse aviso até o Google processar o arquivo pela primeira vez.

## Como projetei as páginas para visitantes e buscadores?

Redesenhei o site página por página em um ciclo simples: mapear os problemas, testar alternativas de layout, escolher uma e implementar. A primeira versão funcionava tecnicamente, mas tinha cara de rascunho.

Uma revisão com prints no desktop e no celular revelou os principais gargalos:

- **Meu nome estava escondido** em texto cinza pequeno, tirando destaque da identidade principal da página.
- **Meu resultado mais forte ficava oculto** no meio da página, em fonte pequena.
- **Tags de ferramentas pareciam botões clicáveis** porque usavam a mesma borda dos links.
- **O contraste estava fraco e os botões eram pequenos**, com cerca de 32px de altura.
- **Dados repetidos divergiam entre páginas**, como uma métrica e a data de um post.
- **A versão mobile era apenas um desktop espremido**, com uma foto enorme empurrando todo o conteúdo para baixo.

Cada página passou então pelas mesmas sete etapas:

1. Tirar prints da página publicada no desktop e em telas de celular (390px a 430px).
2. Listar ajustes com base em UX: hierarquia visual, contraste, áreas de toque, espaçamento e consistência.
3. Montar de duas a quatro opções de layout lado a lado com textos reais e minha foto real.
4. Escolher uma direção e refinar detalhes pontuais.
5. Padronizar espaçamentos em uma escala de 8px.
6. Escrever a especificação para o Claude Code com tamanhos, cores, textos, acessibilidade e schema exatos.
7. Compilar, testar de 360px a 2.560px e validar os dados estruturados no [Teste de Pesquisa Aprimorada (Rich Results Test)](https://search.google.com/test/rich-results?hl=pt-br).

**O celular ganhou sua própria ordem em vez de um desktop reduzido.** A primeira home mobile empilhava todas as seções do desktop e chegava a cerca de 3.000px de altura. A versão final ficou em torno de 1.400px — quase metade. Priorizei o que quem acessa precisa na primeira dobra (quem sou, dois botões e artigos recentes) e reorganizei o resto. A foto grande virou um avatar compacto ao lado do meu nome, e o menu passou para um botão flutuante fácil de alcançar com o polegar.

**Cada escolha visual precisava continuar rastreável.** As seções expansíveis de Sobre e Habilidades usam o elemento nativo `<details>` do HTML, mantendo o texto disponível para buscadores. Os filtros do blog apenas ocultam artigos já presentes no HTML, e textos mais curtos no mobile são trocados via CSS, sem injeção por JavaScript.

## O que deu errado e como corrigi?

A maioria dos erros veio de caminhos de pasta, nomenclatura e um arquivo no lugar errado — raramente do código em si. Se o seu deploy falhar, confira estes pontos primeiro:

| Problema | Causa | Solução |
| :--- | :--- | :--- |
| Projeto criado na pasta errada | O caminho da pasta tinha acento (`Portfólio`) | Passei a usar caminhos simples sem acentos nem espaços, como `C:\projects\portfolio` |
| "Repository not found" no push | Nome do repositório não batia com meu usuário (que tinha hífen) | Renomeei para `usuario.github.io` e atualizei o remoto com `git remote set-url` |
| Site não publicado | Repositório estava privado | Tornei o repositório público (exigência do GitHub Pages gratuito) |
| Workflow nunca rodou | `deploy.yml` ficou em `.github/` em vez de `.github/workflows/` | Movi o arquivo com `git mv` |
| "No event triggers defined in on" | YAML vazio ou indentado com tabs | Colei o YAML novamente usando apenas espaços |
| Falha no build (exit code 1) | Workflow rodou uma versão antiga do Node | Adicionei `node-version: 24` na action do Astro |
| Dois deploys competindo | Origem do Pages estava em "Deploy from a branch" | Mudei a origem para GitHub Actions |
| `npm` bloqueado no PowerShell | Política de execução de scripts do Windows | Rodei `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Configuração do Astro não carregava | Colei código do cabeçalho dentro de `astro.config.mjs` | Restaurei com `git checkout -- astro.config.mjs` |
| E-mail pessoal exposto no site | Usei o endereço errado na primeira versão | Substituí em todos os arquivos com localizar e substituir no VS Code |
| Nome de marca já ocupado | Não pesquisei o nome antes de construir | Fiz rebranding para o meu nome, criando novo usuário, URL e propriedade no Search Console |

O redesign também teve excessos. Cheguei a colocar cartões brancos pesados e uma faixa escura de contato antes de voltar para linhas minimalistas. Meu primeiro filtro do blog era um dropdown que cobria os artigos, então troquei por um painel inline. Em todos os casos, a solução foi a mesma: alterar uma coisa por vez.

## Como configurei o SEO técnico e o schema?

O site segue o mesmo checklist técnico que aplico em projetos de clientes ou em um [site de pequena empresa](/pt/blog/seo-para-pequenas-empresas/): fácil de rastrear, claro sobre quem assina o conteúdo e rápido. Se esses conceitos ainda são novos, comece pelo [guia de SEO para iniciantes](/pt/blog/o-que-e-seo/).

**Rastreamento e indexação**

- URL canônica em toda página indexável, sempre com barra final (*trailing slash*).
- Sitemaps XML gerados automaticamente, deixando projetos sem página completa de fora.
- `robots.txt` liberado para buscadores e crawlers de IA, apontando direto para os sitemaps.
- Links internos com barra final para evitar redirecionamentos desnecessários no GitHub Pages.

**Dados estruturados (JSON-LD)**

A decisão principal foi centralizar minha autoria em uma única entidade `Person` com `@id` fixo, referenciada por todas as páginas. Assim, buscadores e ferramentas de IA conectam cada artigo e projeto à mesma pessoa.

- **Um nó `Person`** com `@id` fixo reunindo cargo, localização, habilidades, certificações e LinkedIn.
- **Todo artigo** gera `BlogPosting` apontando para essa `Person` como autora e publisher, além de datas, contagem de palavras, tempo de leitura e categoria — e `FAQPage` extraído automaticamente da seção `## FAQ`.
- **Projetos** usam `Article` e `BreadcrumbList`; a página Sobre usa `ProfilePage`; a raiz do site usa `WebSite`.
- **Tempo de leitura e contagem de palavras são calculados** a partir do Markdown no build, evitando divergência entre o texto visível e o JSON-LD.
- **Assinatura e caixa de autora batem com o schema**, garantindo coerência entre o que pessoas e robôs leem.

O Search Console validou as trilhas de navegação sem erros, e testo novos templates no Teste de Pesquisa Aprimorada antes de publicar.

**Performance e mídia**

- Fonte `Hanken Grotesk` auto-hospedada com preload.
- Imagens de capa renomeadas de forma descritiva, comprimidas, convertidas para WebP no build e carregadas com alta prioridade por serem o maior elemento da tela (LCP).
- Alt text descritivo nas imagens de conteúdo e crédito fotográfico em todas as fotos de banco.

**Compartilhamento**

- Cards Open Graph e X com imagem de 1.200 × 630 px.
- Favicon próprio em SVG e ICO.

## O que fiz para GEO e busca com IA?

Em GEO (*Generative Engine Optimization*), o foco foi facilitar que ferramentas de IA leiam, validem e citem o site: respostas diretas, estrutura limpa e autoria consistente. Essa linha acompanha as recomendações do [guia de GEO da Reply](https://www.reply.com/en/digital-experience/geo-content-optimization) e da [Geeky Tech](https://www.geekytech.co.uk/geo-in-different-content-types-blogs-guides-docs/).

- **Resposta direta logo na abertura.** O primeiro parágrafo de cada artigo entrega a resposta principal sem rodeios.
- **Subtítulos claros e sumário "Neste artigo"**, ajudando tanto leitores quanto crawlers a localizar cada seção.
- **Identidade consistente.** Meu nome, especialidades e projetos aparecem da mesma forma no texto, no schema e no LinkedIn.
- **Arquivo `llms.txt` gerado automaticamente** no build, resumindo o site para assistentes de IA. Como ainda é uma [proposta da comunidade](https://llmstxt.org/), trato como um complemento leve, não como atalho de ranqueamento.
- **Crawlers de IA liberados** no `robots.txt`.
- **Bing Webmaster Tools**, já que o índice do Bing alimenta o Microsoft Copilot e outras experiências de busca com IA.

Com o site no ar e indexado no Google e no Bing, acompanho periodicamente no ChatGPT, Perplexity e Gemini as perguntas que este blog responde para observar quais fontes são citadas e onde posso elevar a profundidade do conteúdo.

## O que eu faria diferente se começasse hoje?

A maior lição prática foi fechar nome e endereço antes de escrever qualquer código. Esta é a ordem que eu seguiria começando do zero:

1. **Pesquise o nome da marca primeiro.** Confira Google, registros de empresas e plataformas antes de adotar um nome.
2. **Defina a URL antes do Search Console.** Escolha hospedagem, usuário ou domínio final primeiro para não reiniciar a indexação depois.
3. **Use um e-mail profissional desde o primeiro dia.** Um endereço antigo continua visível no histórico público do Git.
4. **Mantenha caminhos locais simples.** Sem acentos nem espaços.
5. **Abra a pasta do projeto no VS Code antes de tudo** para que o terminal comece sempre no diretório certo.
6. **Confira o caminho do workflow e a versão do Node** antes do primeiro push.
7. **Limpe o template cedo.** Apague posts de exemplo, imagens fictícias e componentes sem uso antes de irem para o sitemap.
8. **Registre uma linha de base primeiro.** Salve notas do PageSpeed e dados do Search Console antes de alterar qualquer página.
9. **Comece pelo celular e pela primeira tela**, depois expanda para o desktop.
10. **Defina tokens de design e escala de 8px no primeiro dia.**
11. **Centralize dados fixos em um único arquivo** (métricas, datas, bio) para todas as páginas exibirem os mesmos números.
12. **Planeje a autoria e o schema antes do layout**, pois eles definem o que precisa ficar visível na página.
13. **Guarde provas enquanto constrói** — prints e números de antes e depois — em vez de tentar reconstruir tudo no final.

## Considerações finais

Montar um portfólio em Astro no GitHub Pages mostra na prática que dá para ter controle total de SEO técnico sem orçamento inicial, desde que nome, endereço e estrutura de pastas sejam definidos logo no começo.

Quer ver as ferramentas gratuitas que configurei neste site e o que cada uma mostrou? Leia [Ferramentas gratuitas de SEO em 2026: o stack que eu uso na prática](/pt/blog/ferramentas-seo-gratis/). Se quiser conversar sobre um projeto de SEO ou GEO, [entre em contato](/pt/contact/) ou [conecte-se comigo no LinkedIn](https://www.linkedin.com/in/anacpsg).

## FAQ

### GitHub Pages é bom para SEO?

Sim, para sites estáticos. Ele entrega HTML puro em HTTPS e dá controle total sobre sitemap, `robots.txt`, URLs canônicas e dados estruturados. Manter uma URL estável e uma boa estrutura pesa mais do que a escolha da hospedagem.

### Posso usar um domínio próprio depois?

Sim. O GitHub Pages aceita domínios próprios, e a documentação do Astro mostra o passo a passo. Apenas planeje a migração: um domínio novo exige nova propriedade no Search Console e redirecionamentos das URLs antigas.

### Preciso saber programar?

Não, mas você aprende o básico no processo. Comecei sem experiência em Node.js, Git ou sites estáticos e usei o Claude Code para resolver configurações e erros. A maior parte do tempo vai em ambiente, caminhos de arquivo e deploy.

### É realmente gratuito?

Sim. Astro, Node.js, Git, VS Code e GitHub Pages são gratuitos para repositórios públicos. O único custo opcional é o registro de um domínio próprio.

### Quanto tempo leva para colocar no ar?

Levei cinco dias da instalação das ferramentas até pedir a indexação, incluindo um rebranding. Sem o rebranding e os erros iniciais de deploy, um site enxuto vai ao ar em um ou dois dias.

## Fontes

- Astro Docs: [Deploy your Astro site to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- Search Engine Land: [What is SEO? Search engine optimization](https://searchengineland.com/guide/what-is-seo)
- Reply: [The new search: how to master generative engine optimization](https://www.reply.com/en/digital-experience/geo-content-optimization)
- Geeky Tech: [GEO in different content types: blogs, guides, docs](https://www.geekytech.co.uk/geo-in-different-content-types-blogs-guides-docs/)
- llmstxt.org: [The llms.txt proposal](https://llmstxt.org/)
- Google: [Teste de Pesquisa Aprimorada (Rich Results Test)](https://search.google.com/test/rich-results?hl=pt-br) e [Search Console](https://search.google.com/search-console/about?hl=pt-br)
- Microsoft: [Bing Webmaster Tools](https://www.bing.com/webmasters/about)