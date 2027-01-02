---
title: 'Nofollow, sponsored ou UGC? Um guia rápido sobre atributos rel de links'
seoTitle: 'Nofollow, sponsored e UGC: quando usar'
description: 'Veja o que nofollow, sponsored e UGC sinalizam ao Google, quando aplicar cada atributo e como links qualificados apoiam tráfego e GEO.'
pubDate: 2026-12-22
updatedDate: 2027-01-01
category: 'SEO off-page'
tags:
  - 'SEO off-page'
  - 'Link building'
  - 'Atributos rel'
  - 'SEO técnico'
  - 'GEO'
image: '../../assets/blank-white-hang-tag-dark-gray-fabric.jpg'
imageAlt: 'Etiqueta retangular branca e lisa, sem texto, com cordão sobre tecido texturizado cinza-escuro'
imageCredit: 'Andrzej Gdula no Unsplash'
imageCreditUrl: 'https://unsplash.com/@andrzejgdula'
translationSlug: 'link-rel-attributes-guide'
draft: false
---

O atributo `rel` de um link informa ao Google a relação entre a página de origem e a URL de destino: endosso editorial, inserção paga (`sponsored`), conteúdo gerado por usuários (`ugc`) ou ausência de endosso (`nofollow`). Links editoriais padrão dispensam esses qualificadores.

Entender como cada atributo funciona importa nos dois lados do SEO off-page: ao auditar backlinks conquistados no ar e ao inserir links externos no próprio site sem violar acidentalmente as políticas de spam do Google.

> **Principais pontos**
>
> - Sem restrição de `rel`, o sinal é de endosso editorial; `sponsored`, `ugc` e `nofollow` qualificam links pagos, de usuários ou sem endosso.
> - Desde 2019, o Google trata `nofollow`, `sponsored` e `ugc` como sinais (*hints*), não como regras absolutas.
> - Mesmo sem transferência direta de ranqueamento, links qualificados geram tráfego de referência, mantêm o perfil natural e apoiam a visibilidade em busca com IA.
> - Inserções pagas devem usar `rel="sponsored"` (ou `rel="nofollow"`) para respeitar as políticas de spam do Google.
> - Conferir o atributo `rel` e diretivas da página no navegador leva cerca de 10 segundos.

## O que significa cada atributo de link?

Ao apontar para outro domínio, a tag HTML `<a>` pode incluir um atributo `rel` descrevendo a natureza da referência:

~~~html
<a href="https://exemplo.com.br/guia" rel="sponsored">Guia de exemplo</a>
~~~

Veja como o Google define cada opção no guia sobre como [qualificar links de saída](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=pt-br):

| Atributo | O que sinaliza ao Google | Exemplos comuns | Repassa autoridade? |
| --- | --- | --- | --- |
| Nenhum (link padrão) | Endosso editorial | Matérias, guias, citações técnicas, recursos de parceiros | Sim |
| `rel="sponsored"` | Inserção paga ou acordo comercial | Publiposts, anúncios, links de afiliado | Em geral, não |
| `rel="ugc"` | Conteúdo enviado por usuários sem revisão editorial | Comentários de blog, tópicos em fóruns, comunidades | Em geral, não |
| `rel="nofollow"` | Sem endosso explícito | Referências externas ou políticas editoriais sem link | Em geral, não |

Em setembro de 2019, o Google atualizou o modelo para tratar `nofollow`, `sponsored` e `ugc` como **sinais** (*hints*) para rastreamento, indexação e ranqueamento. Na prática, links qualificados continuam geralmente fora do repasse direto de autoridade, embora ajudem os buscadores a interpretar padrões de links na web.

## Por que links qualificados ainda importam?

Descartar uma publicação só porque ela aplica `rel="nofollow"` ou `rel="sponsored"` faz sentido apenas quando o objetivo exclusivo é repasse direto de PageRank. Em veículos com audiência real, links qualificados continuam entregando três benefícios práticos:

- **Tráfego de referência:** leitores não inspecionam o HTML antes de clicar em uma fonte útil. Um link bem posicionado em um portal respeitado pode gerar visitas qualificadas e leads independentemente do `rel`.
- **Perfil de backlinks natural:** domínios reais acumulam uma mistura de links padrão e qualificados vindos de imprensa, fóruns, diretórios e redes. Um perfil composto só por âncoras exatas sem atributo parece artificial.
- **Sinais de marca para GEO:** ferramentas de busca com IA como Google AI Overviews, Modo IA, ChatGPT e Perplexity cruzam fontes independentes para montar respostas. Ser citado em veículos confiáveis ajuda a conectar a marca à categoria mesmo com `nofollow`.

Quando há pagamento, permuta ou acordo comercial, usar `rel="sponsored"` (ou `rel="nofollow"`) é obrigatório — links pagos sem sinalização para manipular ranqueamento violam as [políticas de spam da Pesquisa Google](https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br). Para o contexto completo de estratégia off-page, leia [*O que é link building e como funciona?*](/pt/blog/o-que-e-link-building/) e [*Digital PR, links e autoridade de marca na busca com IA em 2027*](/pt/blog/digital-pr-autoridade-marca-busca-ia/).

## Como verificar o atributo rel de um link em 10 segundos?

Não é preciso ferramenta paga de SEO para conferir como uma publicação foi ao ar:

1. Abra a página onde o seu link aparece.
2. Clique com o botão direito no texto âncora e selecione **Inspecionar** (ou pressione `Ctrl+Shift+I` / `Cmd+Option+I`).
3. Observe o elemento `<a href="...">` e confira se existe `rel="nofollow"`, `rel="sponsored"` ou `rel="ugc"`.
4. Verifique diretivas no nível da página e redirecionamentos: uma tag `<meta name="robots" content="nofollow">` no `<head>` ou um cabeçalho HTTP `X-Robots-Tag: nofollow` afeta todos os links do documento, mesmo que a tag `<a>` pareça limpa. Cadeias de redirecionamento também merecem conferência.

Combine essa checagem rápida com [*Ferramentas gratuitas de SEO em 2026: o stack que eu uso na prática*](/pt/blog/ferramentas-seo-gratis/) e, para operações enxutas, com [*SEO para pequenas empresas: o que priorizar para gerar clientes*](/pt/blog/seo-para-pequenas-empresas/).

## Considerações finais

Incluir a conferência de `rel` de 10 segundos no QA pós-publicação evita surpresas em campanhas de link building e separa com clareza entregas editoriais de inserções pagas.

## FAQ

### Links nofollow prejudicam o SEO?

Não. Links `nofollow` não penalizam o site; apenas indicam ao Google que a página de origem não endossa editorialmente o destino e fazem parte de qualquer perfil saudável.

### Um link pode ter mais de um atributo rel?

Sim. É possível combinar vários valores separados por espaço no mesmo atributo, como `rel="ugc nofollow"` ou `rel="sponsored nofollow"`.

### `rel="noopener"` ou `rel="noreferrer"` bloqueiam valor de SEO?

Não. Nenhum dos dois bloqueia sinais de ranqueamento em SEO. No entanto, `rel="noreferrer"` remove o cabeçalho HTTP referrer, o que pode fazer os cliques aparecerem como tráfego direto em vez de tráfego de referência nas ferramentas de analytics.

## Fontes

- Google Search Central: [Qualificar links de saída para o Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=pt-br)
- Google Search Central Blog: [Evolving "nofollow": new ways to identify the nature of links](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify)
- Google Search Central: [Políticas de spam da Pesquisa Google](https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br)