---
title: 'Nofollow, sponsored ou UGC? Um guia rápido sobre atributos rel de links'
seoTitle: 'Nofollow, sponsored e UGC: quando usar'
description: 'Entenda o que nofollow, sponsored e ugc sinalizam ao Google, quando usar cada um e como esses links geram tráfego e visibilidade de marca.'
pubDate: 2026-12-22
category: 'SEO off-page'
image: '../../assets/blank-white-hang-tag-dark-gray-fabric.jpg'
imageAlt: 'Etiqueta retangular branca e lisa, sem texto, com cordão sobre tecido texturizado cinza-escuro'
imageCredit: 'Andrzej Gdula no Unsplash'
imageCreditUrl: 'https://unsplash.com/@andrzejgdula'
translationSlug: 'link-rel-attributes-guide'
draft: false
---

**O atributo `rel` de um link indica ao Google a relação entre a página de origem e a URL de destino: endosso editorial, inserção paga (`sponsored`), conteúdo gerado por usuários (`ugc`) ou link sem endosso (`nofollow`).** Links editoriais padrão dispensam esses atributos.

> **Sobre a autora:** Sou Ana Carolina Gomes, especialista em SEO e GEO, atuando com SEO off-page e link building desde 2023. Em mercados internacionais competitivos, conquistei com minha equipe mais de 250 links por trimestre, e conferir o atributo `rel` das publicações era uma das primeiras etapas de controle em cada campanha.

> **Principais pontos**
>
> - A ausência de `rel` sinaliza endosso editorial; `sponsored`, `ugc` e `nofollow` qualificam links pagos, de usuários ou sem endosso.
> - Desde 2019, o Google trata `nofollow`, `sponsored` e `ugc` como sinais (*hints*) de referência, em vez de regras absolutas.
> - Mesmo sem transferir autoridade direta de ranqueamento, links qualificados geram tráfego de referência, mantêm o perfil de backlinks natural e reforçam sinais de marca para buscas com IA.
> - Links pagos precisam levar `rel="sponsored"` (ou `rel="nofollow"`) para respeitar as políticas de spam do Google.
> - A conferência do atributo leva segundos no navegador e dispensa ferramentas pagas.

## O que significa cada atributo de link?

Ao apontar para outro domínio, um site pode inserir o atributo `rel` dentro da tag de link no HTML (`<a>`) para informar aos buscadores a natureza daquela referência:

~~~html
<a href="https://exemplo.com.br/guia" rel="sponsored">Guia de exemplo</a>
~~~

| Atributo | O que sinaliza ao Google | Exemplos comuns | Repassa valor de ranqueamento? |
| --- | --- | --- | --- |
| **Nenhum (link padrão)** | Endosso editorial | Citações, guias, referências jornalísticas | Sim |
| **`rel="sponsored"`** | Inserção paga ou acordo comercial | Publiposts, anúncios, links de afiliados | Em geral, não |
| **`rel="ugc"`** | Publicado por usuário, sem revisão editorial | Comentários de blog, tópicos de fórum | Em geral, não |
| **`rel="nofollow"`** | Ausência de endosso explícito | Referências não confiáveis ou sem validação editorial | Em geral, não |

Desde 2019, o Google trata `nofollow`, `sponsored` e `ugc` como **sinais** (*hints*) para rastreamento, indexação e ranqueamento. Na prática, links com esses atributos costumam ficar fora do cálculo direto de autoridade, mas ajudam o buscador a interpretar padrões de referência na web.

## Por que links qualificados ainda importam?

Descartar uma publicação apenas por conter `rel="nofollow"` ou `rel="sponsored"` faz sentido somente quando o único objetivo é transferência direta de PageRank. Se o veículo tem audiência real, o link continua útil por três motivos:

- **Tráfego de referência:** leitores clicam em referências relevantes sem consultar o código HTML.
- **Perfil de links natural:** domínios reais acumulam uma combinação de links padrão e qualificados; um perfil formado apenas por links sem atributo e com texto âncora exato levanta suspeitas.
- **Sinais de marca para GEO:** citações e links em publicações respeitadas ajudam ferramentas como ChatGPT, Perplexity e AI Overviews a associar a marca ao seu tema de atuação.

O ponto central é alinhar o tipo de publicação às diretrizes do buscador. Links pagos devem usar `rel="sponsored"` (ou `rel="nofollow"`), já que a compra de links voltada à transferência de autoridade viola as políticas de spam do Google — assunto detalhado em [O que é link building e como funciona?](/pt/blog/o-que-e-link-building/).

## Como verificar o atributo rel de um link em 10 segundos?

Não é necessário usar ferramenta paga para conferir como o link foi publicado:

1. Abra a página onde o link aparece.
2. Clique com o botão direito sobre o texto âncora e selecione **Inspecionar**.
3. Localize a tag `<a href="...">` no painel HTML e verifique se há `rel="nofollow"`, `rel="sponsored"` ou `rel="ugc"`.
4. Verifique regras no nível da página e redirecionamentos: uma tag `<meta name="robots" content="nofollow">` ou o cabeçalho HTTP `X-Robots-Tag: nofollow` afeta todos os links do documento, e cadeias de redirecionamento exigem checagem adicional.

## Considerações finais

Incluir a conferência do atributo `rel` logo após a publicação evita surpresas em campanhas de aquisição de links e ajuda a separar entregas editoriais de espaços patrocinados. Essa rotina rápida complementa as verificações técnicas descritas em [Ferramentas gratuitas de SEO em 2026](/pt/blog/ferramentas-seo-gratis/).

## FAQ

### Links nofollow prejudicam o SEO?

Não. Links `nofollow` não penalizam o site; eles apenas informam ao Google que a página de origem não está fazendo um endosso editorial e fazem parte de qualquer perfil de backlinks saudável.

### Um link pode ter mais de um atributo rel?

Sim. Um site pode combinar valores separados por espaço na mesma tag, como `rel="ugc nofollow"` ou `rel="sponsored nofollow"`.

### rel="noopener" ou rel="noreferrer" bloqueiam valor de SEO?

Não. Nenhum dos dois impede o repasse de sinais de SEO. Entretanto, `rel="noreferrer"` oculta a página de origem para o site de destino, fazendo com que esses cliques apareçam como tráfego direto em vez de tráfego de referência no Google Analytics.

## Fontes

- Google Search Central: [Qualificar links de saída para o Google](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links?hl=pt-br)
- Google Search Central Blog: [Evolving "nofollow": new ways to identify the nature of links](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify)
- Google Search Central: [Políticas de spam da Pesquisa Google](https://developers.google.com/search/docs/essentials/spam-policies?hl=pt-br)