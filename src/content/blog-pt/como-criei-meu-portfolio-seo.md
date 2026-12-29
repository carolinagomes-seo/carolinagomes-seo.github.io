---
title: 'Como construí um portfólio de SEO gratuito com Astro e GitHub Pages'
seoTitle: 'Portfólio de SEO gratuito com Astro'
description: 'Como construí meu portfólio de SEO em cinco dias por R$ 0 com Astro e GitHub Pages: 12 passos, os erros que corrigi e a configuração de SEO, schema e GEO.'
pubDate: 2026-10-10
updatedDate: 2026-12-22
category: 'SEO técnico'
image: '../../assets/website-wireframe-sketches-black-and-white.jpg'
imageAlt: 'Foto em preto e branco de rascunhos de wireframe desenhados à mão para um layout de site desktop e duas telas de celular, sombreados em aquarela no papel'
imageCredit: 'Hal Gatewood no Unsplash'
imageCreditUrl: 'https://unsplash.com/pt-br/fotografias/esbocos-em-aquarela-de-layouts-de-sites-tZc3vjPCk-Q'
translationSlug: 'how-i-built-my-seo-portfolio-site'
---

**Construí meu portfólio de SEO como um site estático em Astro, hospedado gratuitamente no GitHub Pages e publicado automaticamente com GitHub Actions.** Levou cinco dias, de 6 a 10 de outubro de 2026, incluindo a correção de erros de deploy e um rebranding. E o custo total? Zero.

> **Sobre a autora:** Sou Ana Carolina Gomes, especialista em SEO e GEO. Eu nunca tinha usado Node.js nem um gerador de sites estáticos antes deste projeto, e o construí com a ajuda do Claude Code, um assistente de IA para programação. Este artigo cobre o processo completo: os passos, as decisões, os erros e o que eu faria diferente. O resultado está no ar em [carolinagomes-seo.github.io](https://carolinagomes-seo.github.io/), o site que você está lendo agora.

**Neste artigo, você vai ver:**

- Por que escolhi um site estático em vez de Wix ou Webflow
- Por que Astro e GitHub Pages, e não Vercel
- O passo a passo de 12 etapas para construir e publicar
- Como projetei as páginas para visitantes e buscadores
- O que deu errado e como corrigi
- Como configurei SEO técnico, schema e GEO

> **Principais pontos**
>
> - Um site estático dá controle total sobre SEO técnico de graça.
> - Escolha seu nome e endereço antes de escrever qualquer código. Cada mudança de URL significa começar do zero no Search Console.
> - A maioria dos meus erros veio de caminhos de arquivos, nomes e um arquivo no lugar errado, não de código.
> - Projete primeiro para celular (*mobile-first*), com um objetivo claro para a primeira tela.
> - Uma entidade de autora clara, repetida no texto, no schema e no LinkedIn, ajuda buscadores e ferramentas de IA a conectar o seu trabalho a você.

| Projeto | Resumo rápido |
| :--- | :--- |
| **Stack** | Astro (template de blog), Git, GitHub, GitHub Actions, GitHub Pages, VS Code no Windows |
| **Tempo** | 5 dias (6 a 10 de outubro de 2026) |
| **Custo** | R$ 0 (sem domínio próprio, sem plano pago) |
| **Páginas** | Início, Sobre, Habilidades, Contato, Estudos de caso e Blog |
| **Status** | No ar, sitemap enviado, indexação solicitada no Google e no Bing |

## Por que construí um site estático em vez de usar Wix ou Webflow?

Escolhi um site estático porque é gratuito, não tem anúncios e me dá controle total sobre o HTML, schema, sitemap e velocidade. Para um portfólio de SEO, esse controle é o ponto principal: o próprio site é a prova do que eu sei fazer.

Havia um segundo motivo. O [guia para iniciantes do Search Engine Land](https://searchengineland.com/guide/what-is-seo) diz que uma das melhores formas de aprender SEO é construir o próprio site e testar o que funciona. Eu queria um espaço para praticar SEO técnico e GEO, não apenas escrever sobre eles.

Veja como as opções se compararam para o que eu precisava:

| Plataforma | Custo inicial | Controle sobre SEO técnico | Por que não escolhi |
| :--- | :--- | :--- | :--- |
| Wix | Tem plano gratuito | Limitado | O plano gratuito exibe anúncios da plataforma e limita o que posso alterar no código |
| Squarespace | Apenas pago | Limitado | Não tem plano gratuito |
| Webflow | Tem plano gratuito | Bom | O plano gratuito tem limite de páginas e não aceita domínio próprio |
| Google Sites | Gratuito | Muito limitado | Quase nenhum controle sobre schema, metadados ou código |
| **Site estático (Astro)** | **Gratuito** | **Total** | **Escolhido** |

A contrapartida é real: um site estático pede que você aprenda algumas ferramentas de desenvolvimento. Se você só precisa de uma página simples rápido, um construtor visual resolve. Se quiser entender como os sites funcionam por baixo dos panos, um site estático ensina muito mais.

## Por que Astro, e por que GitHub Pages em vez de Vercel?

Escolhi Astro porque ele gera HTML estático puro, e GitHub Pages porque um portfólio estático não precisa de nada além disso. O fator decisivo para a hospedagem não foram os recursos, mas manter um endereço estável.

**Por que Astro.** O Astro gera páginas em HTML puro, que os buscadores conseguem ler sem precisar executar JavaScript. Ele já traz integração nativa de sitemap e coleções de conteúdo (*content collections*), então escrevo os artigos e estudos de caso como arquivos Markdown. Também olhei Hugo e HTML escrito à mão, mas o template de blog do Astro me entregou uma base funcional em minutos.

**Por que deixei a Vercel de lado.** Vercel, Netlify e Cloudflare Pages são ótimas hospedagens, e a Vercel oferece extras como *preview deploys*, redirecionamentos e cabeçalhos customizados. Mas, quando pensei nisso, meu site já estava no ar no GitHub Pages. Mudar alteraria o endereço, e cada mudança de URL exige uma nova propriedade no Search Console e recomeçar a indexação do zero. Para um site estático pequeno, esses extras não justificavam o recomeço.

A lição: para SEO, o mais importante sobre a hospedagem é ter um endereço estável, não a plataforma em si.

Aqui estão as outras decisões principais:

| Decisão | O que escolhi | Alternativas | Por quê |
| :--- | :--- | :--- | :--- |
| Estudos de caso | Coleção Markdown com campo de status | Páginas fixas no código | Novos casos entram como texto; os inacabados aparecem como "em andamento" |
| Fonte | Hanken Grotesk auto-hospedada, com preload | Link do Google Fonts | Mesmo visual, uma requisição externa a menos, melhor para Core Web Vitals |
| Marca | Carolina Gomes, SEO & Brand | ACmkt e outros nomes curtos | ACmkt conflitava com empresas existentes, e as outras opções já estavam em uso nas buscas |
| Endereço | carolinagomes-seo.github.io | Um domínio próprio | Gratuito, e um domínio pode ser adicionado depois sem reconstruir o site |
| Posicionamento | Mercados internacionais competitivos | Focar em um único setor | Mantém os resultados reais visíveis sem prender o site a um único nicho |

## O que você precisa antes de começar?

Você precisa de quatro itens gratuitos: Node.js, Git, uma conta no GitHub e um editor de código. Não precisa saber programar, mas vai usar bastante o terminal.

- **[Node.js](https://nodejs.org/en):** roda o Astro no seu computador. Instalei a versão v24 LTS com o instalador do Windows e pulei a opção de Docker sugerida pelo site.
- **[Git](https://git-scm.com/):** controla suas alterações e envia o código para o GitHub.
- **Uma conta no [GitHub](https://github.com/):** hospeda o código e, via GitHub Pages, o seu site. Escolha o nome de usuário com cuidado, porque ele vira parte do endereço do site.
- **[VS Code](https://code.visualstudio.com/):** um editor gratuito com terminal integrado.

Antes de instalar qualquer coisa, decida duas coisas: o nome da sua marca e o endereço final. Aprendi isso do jeito difícil, como você vai ver na seção de erros.

## Como construir e publicar um site Astro no GitHub Pages em 12 passos?

Você cria um projeto Astro, envia para um repositório no GitHub com o seu nome de usuário e deixa um fluxo do GitHub Actions compilar e publicar o site a cada push. Estes são os 12 passos que segui, da escolha da plataforma até pedir a indexação ao Google. O [guia oficial de deploy no GitHub Pages do Astro](https://docs.astro.build/en/guides/deploy/github/) detalha os passos 4 a 7.

1. **Escolha a plataforma.** Comparei Wix, Squarespace, Webflow e site estático, e escolhi o site estático (veja a tabela acima).
2. **Instale as ferramentas.** Node.js e Git, além do VS Code.
3. **Crie o projeto Astro com o template de blog.** No terminal, rode `npm create astro@latest`, escolha o template de blog e depois rode `npm run dev` para visualizar o site em `localhost:4321`.
4. **Crie o repositório no GitHub.** Dê exatamente o nome `usuario.github.io`, usando seu nome de usuário real do GitHub. Isso coloca o site na raiz do endereço, sem pasta extra na URL.
5. **Configure a URL do site.** No arquivo `astro.config.mjs`, defina `site: 'https://usuario.github.io'`. O Astro usa isso para as URLs canônicas e para o sitemap.
6. **Adicione o workflow de deploy.** Crie `.github/workflows/deploy.yml` com o workflow do guia do Astro. Ele usa a action oficial do Astro, então cada push na branch principal recompila e publica o site.
7. **Faça o push e mude o Pages para GitHub Actions.** Deixe o repositório público, vá em Settings, Pages e mude a origem (*Source*) para GitHub Actions. Meu primeiro deploy verde veio depois de corrigir o workflow e a versão do Node.
8. **Planeje a estrutura.** Defini um cabeçalho e seis páginas principais: Início (introdução curta, números reais, trabalhos em destaque e contato), Sobre, Habilidades, Contato, Estudos de caso e Blog. Estudei outros portfólios e mantive um estilo minimalista em preto e branco.
9. **Monte os estudos de caso como uma coleção de conteúdo.** Cada estudo de caso é um arquivo Markdown com uma estrutura padrão: desafio, estratégia, execução e resultados. Um campo de status marca casos inacabados como "em andamento", evitando páginas quebradas.
10. **Adicione SEO técnico e GEO.** JSON-LD conectado, imagem de compartilhamento, favicon, `robots.txt`, `llms.txt` gerado automaticamente, fonte auto-hospedada e links com barra final (*trailing slash*). Explico cada um abaixo.
11. **Publique o primeiro conteúdo.** O [estudo de caso da GreenSip](/pt/case-studies/greensip-mini-capstone/) e o artigo *O que é SEO? Um guia simples e completo para iniciantes*, com imagem de capa otimizada.
12. **Faça a limpeza e peça indexação.** Removi restos do template, enviei o sitemap no [Google Search Console](https://search.google.com/search-console/about), solicitei a indexação e importei o site no [Bing Webmaster Tools](https://www.bing.com/webmasters/about).

Uma coisa que parecia erro e não era: logo depois que enviei o sitemap, o Search Console mostrou "Não foi possível buscar" (*Couldn't fetch*). Propriedades novas costumam exibir esse aviso até o Google ler o arquivo pela primeira vez.

## Como projetei as páginas para visitantes e buscadores?

Redesenhei o site página por página, com um ciclo simples: encontrar os problemas, criar protótipos de opções, escolher uma e construir. A primeira versão funcionava, mas parecia um rascunho.

Uma revisão com capturas de tela no desktop e no celular encontrou os principais problemas:

- **Meu nome estava escondido** em texto cinza pequeno, então nem visitantes nem buscadores viam a entidade principal primeiro.
- **Meu resultado mais forte ficava oculto** no meio da página, em fonte pequena.
- **Tags de ferramentas pareciam botões**, porque usavam a mesma borda dos links reais.
- **O contraste estava fraco e os botões eram pequenos**, com cerca de 32px de altura.
- **Os mesmos dados não batiam** entre as páginas, como uma métrica e a data de um artigo.
- **A versão mobile era um desktop espremido**, com uma foto ocupando a tela inteira e empurrando todo o conteúdo para baixo.

Cada página passou então pelos mesmos sete passos:

1. Tirar print da página no ar no desktop e em tela de celular (390 a 430px de largura).
2. Listar os problemas frente aos fundamentos de UX: hierarquia, contraste, áreas de toque, espaçamento e consistência.
3. Montar de duas a quatro opções lado a lado, com textos reais e minha foto real.
4. Escolher uma e refinar com ajustes pequenos e específicos.
5. Padronizar o espaçamento em uma escala de 8px.
6. Escrever uma especificação de implementação para o Claude Code com tamanhos, cores, textos, acessibilidade e schema exatos.
7. Construir, testar em larguras de 360 a 2.560px e validar o schema no [Teste de Pesquisa Aprimorada](https://search.google.com/test/rich-results) do Google.

**O celular ganhou sua própria ordem, não um desktop menor.** Minha primeira home mobile empilhava todas as seções do desktop e tinha cerca de 3.000px de altura. A versão final ficou com cerca de 1.400px, praticamente a metade. Decidi o que quem visita precisa na primeira tela (quem eu sou, dois botões e artigos recentes) e cortei ou reordenei o resto. A foto grande virou um avatar pequeno ao lado do meu nome, e o menu virou um botão flutuante fácil de alcançar com um polegar.

**Cada escolha de design também precisava continuar rastreável.** As seções expansíveis nas páginas Sobre e Habilidades usam o elemento nativo `<details>` do HTML, mantendo o texto na página para os buscadores. Os filtros do blog apenas ocultam artigos que já existem no HTML. Textos mais curtos no celular são trocados via CSS, nunca gerados por JavaScript.

## O que deu errado e como corrigi?

A maioria dos meus problemas veio de caminhos de arquivos, nomes e um arquivo no lugar errado, não de código. Se o seu deploy falhar, confira estes pontos primeiro.

| Problema | Causa | Solução |
| :--- | :--- | :--- |
| Projeto criado na pasta errada | O nome da minha pasta tinha acento (`Portfólio`) | Usar caminhos simples sem acentos ou espaços, como `C:\projects\portfolio` |
| "Repository not found" no push | O nome do repo não batia com meu usuário real, que tinha hífen | Renomeei o repo para `usuario.github.io` e atualizei o remoto com `git remote set-url` |
| Site não publicado | O repositório estava privado | O GitHub Pages gratuito exige repositório público |
| Workflow nunca rodou | `deploy.yml` estava em `.github/` em vez de `.github/workflows/` | Movi o arquivo com `git mv` |
| "No event triggers defined in on" | O arquivo de workflow estava vazio ou mal indentado | Colei o YAML novamente usando espaços, não tabs |
| Falha no build (exit code 1) | O build usou uma versão mais antiga do Node | Adicionei `node-version: 24` na action do Astro |
| Dois deploys competindo | A origem do Pages estava como "Deploy from a branch" | Mudei a origem para GitHub Actions |
| npm bloqueado no PowerShell | Política de execução de scripts do Windows | Rodei `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Configuração do Astro não carregava | Colei código do cabeçalho dentro de `astro.config.mjs` | Restaurei com `git checkout -- astro.config.mjs` |
| E-mail pessoal em site público | Usei o endereço errado na primeira versão | Substituí em todos os arquivos com localizar e substituir no VS Code |
| Nome de marca já em uso | Não pesquisei o nome antes de construir | Fiz rebranding para meu próprio nome, o que exigiu novo usuário, endereço e propriedade no Search Console |

O redesign teve seus próprios erros, quase todos por exagero. Adicionei cartões brancos pesados e uma faixa de contato escura, depois voltei para linhas minimalistas. Mudei um layout que já funcionava e precisei reverter. Meu primeiro filtro do blog era um dropdown que cobria os artigos, então troquei por um botão que abre a lista na própria página. A solução em todos os casos foi a mesma: mudar uma coisa de cada vez.

## Como configurei o SEO técnico e o schema?

O site segue o mesmo checklist técnico que eu recomendaria a um cliente: fácil de rastrear, claro sobre quem está por trás e rápido. Se esses termos são novos para você, [meu guia de SEO para iniciantes](/pt/blog/o-que-e-seo/) explica o básico.

**Rastreamento e indexação**

- Uma URL canônica em toda página, sempre com barra final (*trailing slash*).
- Um sitemap XML gerado automaticamente (8 URLs no lançamento). Estudos de caso inacabados ficam de fora.
- Um arquivo `robots.txt` que permite todos os crawlers, incluindo crawlers de busca com IA, e aponta para o sitemap.
- Links internos escritos com barra final, para que o GitHub Pages nunca precise redirecioná-los.

**Dados estruturados (JSON-LD)**

A decisão principal foi me transformar em uma única entidade clara para a qual todas as páginas apontam. Assim, buscadores e ferramentas de IA conectam cada artigo e projeto à mesma pessoa.

- **Uma entidade `Person`** com ID fixo na página Sobre, reunindo cargo, localização, habilidades, certificações e perfis como o LinkedIn.
- **Todo artigo** usa `BlogPosting`, com autor e publisher apontando para essa mesma `Person`, além de datas, contagem de palavras, tempo de leitura e categoria.
- **Estudos de caso** usam `Article` e `BreadcrumbList`; a página Sobre usa `ProfilePage`; o site como um todo usa `WebSite`.
- **Tempo de leitura e contagem de palavras são calculados** a partir do texto do artigo, nunca digitados manualmente, para que o schema e a página estejam sempre em sincronia.
- **A assinatura e o box de autora batem com o schema**, para que o que as pessoas veem e o que as máquinas leem digam a mesma coisa.

O Search Console confirmou as trilhas de navegação ("1 item válido detectado"), e eu verifico todo o schema no Teste de Pesquisa Aprimorada antes de publicar.

**Performance e mídia**

- Fonte auto-hospedada com preload.
- A imagem principal foi renomeada de forma descritiva, recortada, comprimida para 164 KB, convertida para WebP no build e carregada com alta prioridade por ser o maior elemento da página.
- Alt text descritivo em toda imagem e crédito fotográfico em toda foto de banco de imagens.

**Compartilhamento**

- Cards Open Graph e X com imagem de compartilhamento de 1.200 × 630.
- Favicon personalizado em SVG e ICO.

## O que fiz para GEO e busca com IA?

Para GEO (otimização para mecanismos generativos, ou *generative engine optimization*), foquei em deixar o site fácil de ler, confiar e citar por ferramentas de IA: respostas diretas, estrutura clara e autoria única. São os mesmos hábitos recomendados pelo [guia de GEO da Reply](https://www.reply.com/en/digital-experience/geo-content-optimization) e pela [Geeky Tech](https://www.geekytech.co.uk/geo-in-different-content-types-blogs-guides-docs/) para conteúdo de blog.

- **Escrita com resposta primeiro (*answer-first*).** O primeiro parágrafo de cada artigo entrega a resposta completa, como no topo deste texto.
- **Subtítulos em formato de pergunta** e um sumário "Nesta página", para que tanto leitores quanto ferramentas de IA possam ir direto ao ponto.
- **Entidades claras.** Meu nome, habilidades e trabalho aparecem escritos do mesmo jeito no texto, no schema e no LinkedIn.
- **Um arquivo `llms.txt`**, gerado automaticamente no build, que resume o site para assistentes de IA. Trata-se de uma [proposta da comunidade](https://llmstxt.org/), não de um padrão oficial, então encaro como um pequeno extra, não como truque de ranqueamento.
- **Crawlers de IA permitidos** no `robots.txt`.
- **Bing Webmaster Tools**, porque o índice do Bing alimenta o Copilot e outras ferramentas de busca com IA, não apenas o próprio Bing.

Em seguida, assim que as páginas estiverem indexadas, vou testar no ChatGPT, Perplexity e Gemini as perguntas que este blog responde (por exemplo, "como construir um portfólio de SEO?" e "o que é Astro?") para ver quais fontes eles citam. Isso mostra o nível que preciso alcançar.

## O que eu faria diferente se começasse hoje?

A maior lição: defina seu nome e seu endereço antes de escrever qualquer código. Esta é a ordem que eu seguiria da próxima vez.

1. **Pesquise o nome da marca primeiro.** Confira Google, registros de empresas e plataformas freelancer antes de usar um nome em qualquer lugar. Meu rebranding me custou um novo usuário no GitHub, novo endereço e nova propriedade no Search Console.
2. **Defina o endereço antes do Search Console.** Escolha a hospedagem, usuário ou domínio final primeiro, porque toda mudança de URL reinicia a propriedade.
3. **Use um e-mail profissional desde o primeiro dia.** Um endereço antigo continua no histórico público do Git mesmo depois de substituído.
4. **Mantenha caminhos de projeto simples.** Sem acentos nem espaços.
5. **Abra a pasta do projeto no VS Code antes de tudo**, para que todo terminal comece no lugar certo.
6. **Confira o local do arquivo de workflow e a versão do Node** antes do primeiro push.
7. **Limpe o template cedo.** Apague posts de exemplo, imagens fictícias e componentes sem uso antes que entrem no sitemap.
8. **Meça uma linha de base primeiro.** Registre notas do PageSpeed e dados do Search Console antes de mudar qualquer coisa, para poder mostrar antes e depois.
9. **Comece pelo celular e pelo objetivo da primeira tela**, depois expanda para o desktop.
10. **Defina tokens de design e uma escala de espaçamento de 8px no dia um**, antes de qualquer layout.
11. **Mantenha um único arquivo de dados para fatos**, como métricas, datas e dados da autora, para que toda página mostre os mesmos números.
12. **Planeje a entidade de autora e o schema primeiro**, já que eles definem o que precisa estar visível em cada página.
13. **Reúna provas enquanto trabalha**, como números de antes e depois e capturas de tela, em vez de tentar reconstruir tudo depois.

Quer ver as ferramentas gratuitas que configurei neste site e o que cada uma mostrou? Leia [*Ferramentas gratuitas de SEO em 2026: o stack que eu realmente uso*](/pt/blog/ferramentas-seo-gratis/). E se quiser conversar sobre trabalho de SEO ou GEO, [entre em contato](/pt/contact/) ou [conecte-se comigo no LinkedIn](https://www.linkedin.com/in/anacpsg).

## FAQ

### GitHub Pages é bom para SEO?

Sim, para um site estático. Ele entrega HTML puro sobre HTTPS, e você controla sitemap, robots.txt, URLs canônicas e schema por conta própria. O que mais importa é ter um endereço estável e um site bem construído, não a hospedagem.

### Posso usar um domínio próprio depois?

Sim. O GitHub Pages aceita domínios próprios, e o guia de deploy do Astro explica como fazer. Apenas se planeje: um novo domínio é um novo endereço, então você vai precisar de uma nova propriedade no Search Console e de redirecionamentos das URLs antigas.

### Preciso saber programar?

Não, mas você vai aprender um pouco no caminho. Comecei sem nenhuma experiência em Node.js, Git ou sites estáticos e usei um assistente de IA para explicar cada passo e erro. Espere gastar a maior parte do tempo com configuração, caminhos de arquivos e ajustes de deploy.

### É realmente gratuito?

Sim. Astro, Node.js, Git, VS Code e GitHub Pages são todos gratuitos para um site público. O único custo opcional é um domínio próprio.

### Quanto tempo leva?

Levei cinco dias da instalação das ferramentas até pedir a indexação, incluindo um rebranding. Sem o rebranding e os erros de deploy, um site básico pode ir ao ar em um ou dois dias.

## Fontes

- Astro Docs: [Deploy your Astro site to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- Search Engine Land: [What is SEO? Search engine optimization](https://searchengineland.com/guide/what-is-seo)
- Reply: [The new search: how to master generative engine optimization](https://www.reply.com/en/digital-experience/geo-content-optimization)
- Geeky Tech: [GEO in different content types: blogs, guides, docs](https://www.geekytech.co.uk/geo-in-different-content-types-blogs-guides-docs/)
- llmstxt.org: [The llms.txt proposal](https://llmstxt.org/)
- Google: [Rich Results Test](https://search.google.com/test/rich-results) e [Search Console](https://search.google.com/search-console/about)
- Microsoft: [Bing Webmaster Tools](https://www.bing.com/webmasters/about)
