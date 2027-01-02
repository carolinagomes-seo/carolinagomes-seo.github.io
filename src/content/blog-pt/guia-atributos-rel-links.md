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

O atributo `rel` de um link indica ao Google a relação entre a página de origem e a URL de destino: endosso editorial, inserção paga (`sponsored`), conteúdo gerado por usuários (`ugc`) ou ausência de endosso (`nofollow`). Links editoriais padrão dispensam esses qualificadores.

> **Principais pontos**
>
> - Sem restrição de `rel`, o sinal é de endosso editorial; `sponsored`, `ugc` e `nofollow` qualificam links pagos, de usuários ou sem endosso.
> - Desde 2019, o Google trata `nofollow`, `sponsored` e `ugc` como sinais (*hints*), não como regras absolutas.
> - Mesmo sem transferência direta de ranqueamento, links qualificados geram tráfego, mantêm o perfil natural e reforçam sinais de marca para IA.
> - Links pagos devem usar `rel="sponsored"` (ou `rel="nofollow"`) para respeitar as políticas de spam.
> - Conferir o `rel` no navegador leva segundos.

## O que significa cada atributo de link?

Ao apontar para outro domínio, um site pode incluir `rel` na tag `<a>` para informar a natureza da referência:

~~~html
<a href="https://exemplo.com.br/guia" rel="sponsored">Guia de exemplo</a>
~~~

| Atributo | O que sinaliza ao Google | Exemplos comuns | Repassa autoridade? |
| --- | --- | --- | --- |
| Nenhum (link padrão) | Endosso editorial | Matérias, guias, citações técnicas | Sim |
| `rel="sponsored"` | Inserção paga ou acordo comercial | Publiposts, anúncios, afiliados | Em geral, não |
| `rel="ugc"` | Enviado por usuário sem revisão editorial | Comentários, fóruns | Em geral, não |
| `rel="nofollow"` | Sem endosso explícito | Referências externas ou políticas sem link | Em geral, não |

Desde 2019, o Google trata `nofollow`, `sponsored` e `ugc` como sinais (*hints*) para rastreamento, indexação e ranqueamento. Na prática, eles costumam ficar fora do cálculo direto de autoridade, embora ajudem a interpretar padrões da web.

## Por que links qualificados ainda importam?

Descartar uma publicação só por conter `rel="nofollow"` ou `rel="sponsored"` faz sentido apenas quando o objetivo exclusivo é repasse direto de PageRank. Em veículos com audiência real, eles continuam úteis por três motivos:

- **Tráfego de referência:** leitores clicam em referências relevantes independentemente do HTML.
- **Perfil de links natural:** domínios reais misturam links padrão e qualificados; um perfil feito só de âncoras exatas sem atributo parece artificial.
- **Sinais de marca para GEO:** citações em veículos respeitados ajudam ChatGPT, Perplexity e AI Overviews a associar a marca ao setor.

Acordos pagos devem levar `rel="sponsored"` (ou `rel="nofollow"`), já que esquemas de links sem sinalização violam as políticas de spam — tema aprofundado em [O que é link building e como funciona?](/pt/blog/o-que-e-link-building/) e em [Digital PR, links e autoridade de marca na busca com IA em 2027](/pt/blog/digital-pr-autoridade-marca-busca-ia/).

## Como verificar o atributo rel de um link em 10 segundos?

Não é preciso ferramenta paga para conferir como o link foi publicado:

1. Abra a página onde o link aparece.
2. Clique com o botão direito na âncora e selecione **Inspecionar**.
3. Confira na tag `<a href="...">` se há `rel="nofollow"`, `rel="sponsored"` ou `rel="ugc"`.
4. Verifique diretivas no nível da página e redirecionamentos: `<meta name="robots" content="nofollow">` ou `X-Robots-Tag: nofollow` afeta todos os links do documento, e cadeias de redirecionamento também merecem atenção.

Combine essa checagem com [Ferramentas gratuitas de SEO em 2026: o stack que eu uso na prática](/pt/blog/ferramentas-seo-gratis/) e com o guia de [SEO para pequenas empresas](/pt/blog/seo-para-pequenas-empresas/).

## FAQ

### Links nofollow prejudicam o SEO?

Não. Links `nofollow` não penalizam o site; apenas indicam que a origem não endossa o destino editorialmente e fazem parte de qualquer perfil saudável.

### Um link pode ter mais de um atributo rel?

Sim. É possível combinar valores separados por espaço na mesma tag, como `rel="ugc nofollow"` ou `rel="sponsored nofollow"`.

### rel="noopener" ou rel="noreferrer" bloqueiam valor de SEO?

Não. Nenhum dos dois bloqueia sinais de SEO, mas `rel="noreferrer"` oculta a origem e pode fazer cliques entrarem como tráfego direto em vez de referência no analytics.

## Considerações finais

Incluir a conferência de `rel` no QA pós-publicação evita surpresas em campanhas de links e separa entregas editoriais de espaços patrocinados.

## Fontes

- Google Search Central: [Qualificar links de saída para o Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=pt-br)
- Google Search Central Blog: [Evolving "nofollow": new ways to identify the nature of links](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify)
- Google Search Central: [Políticas de spam da Pesquisa Google](https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br)