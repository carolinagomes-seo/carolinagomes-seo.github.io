---
title: 'Nofollow, sponsored ou UGC? Um guia rápido sobre atributos rel de links'
seoTitle: 'Nofollow, sponsored ou UGC: quando usar cada atributo'
description: 'Entenda o que nofollow, sponsored e ugc sinalizam ao Google, quando usar cada um e como esses links podem gerar tráfego e ampliar a visibilidade da marca.'
pubDate: 2026-12-22
updatedDate: 2026-12-22
category: 'SEO off-page'
image: '../../assets/blank-white-hang-tag-dark-gray-fabric.jpg'
imageAlt: 'Etiqueta retangular branca em branco com cordão sobre tecido texturizado cinza-escuro'
imageCredit: 'Andrzej Gdula no Unsplash'
imageCreditUrl: 'https://unsplash.com/@andrzejgdula'
translationSlug: 'link-rel-attributes-guide'
---

**O atributo `rel` de um link informa ao Google a relação entre a página que linka e a sua URL, especificando se o link é um endosso editorial, uma inserção paga (`sponsored`), conteúdo gerado por usuários (`ugc`) ou um link não endossado (`nofollow`).** Links editoriais padrão não utilizam nenhum desses atributos.

> **Sobre a autora:** Sou Ana Carolina Gomes, especialista em SEO e GEO que atua com SEO off-page e link building desde 2023. Em minha experiência anterior em mercados internacionais de alta competitividade, minha equipe e eu conquistamos mais de 250 links por trimestre, e uma das primeiras checagens que fazíamos em cada campanha era o atributo `rel` dos links publicados.

**Neste artigo, você vai aprender:**

- O que significa cada atributo de link (`nofollow`, `sponsored`, `ugc`) e o que ele sinaliza ao Google
- Quando usar cada atributo na prática
- Por que links com atributo `rel` ainda importam, mesmo sem transmitir autoridade de ranqueamento
- Como verificar o atributo `rel` de um link em poucos passos

> **Principais pontos**
>
> - `rel` informa ao Google a relação entre quem linka e a sua URL: endosso editorial (sem atributo), inserção paga (`sponsored`), conteúdo de usuário (`ugc`) ou link não endossado (`nofollow`).
> - Desde 2019, o Google trata `nofollow`, `sponsored` e `ugc` como sinais (*hints*), não como regras rígidas.
> - Links com atributo `rel` ainda podem gerar tráfego de referência, contribuir para um perfil de links natural e ampliar a visibilidade de marca em ferramentas de IA.
> - Links pagos devem usar `rel="sponsored"` (ou `rel="nofollow"`); links pagos que transmitem autoridade violam as políticas de spam do Google.
> - Você consegue verificar o `rel` de qualquer link em poucos passos, sem ferramenta paga.

## O que significa cada atributo de link?

Existem quatro categorias de links: padrão (sem atributo), `sponsored`, `ugc` e `nofollow`. Cada uma informa ao Google uma relação diferente entre a página que linka e a URL de destino. Quando um site linka para outro domínio, ele pode adicionar um valor de `rel` dentro da tag HTML de âncora para classificar o link para os buscadores:

```html
<a href="https://example.com/guide" rel="sponsored">Guia de exemplo</a>
