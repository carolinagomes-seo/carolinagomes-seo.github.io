---
title: 'Nofollow, sponsored ou UGC? Um guia rápido sobre atributos rel de links'
seoTitle: 'Nofollow, sponsored ou UGC? Guia rel'
description: 'O que nofollow, sponsored e ugc sinalizam ao Google, quando usar cada um e por que links qualificados ainda trazem tráfego e visibilidade de marca.'
pubDate: 2026-12-22
category: 'SEO off-page'
image: '../../assets/blank-white-hang-tag-dark-gray-fabric.jpg'
imageAlt: 'Etiqueta retangular branca em branco com cordão sobre tecido texturizado cinza-escuro'
imageCredit: 'Andrzej Gdula no Unsplash'
imageCreditUrl: 'https://unsplash.com/@andrzejgdula'
translationSlug: 'link-rel-attributes-guide'
draft: false
---

**O atributo `rel` de um link informa ao Google a relação entre a página que linka e a sua URL, especificando se o link é um endosso editorial, uma inserção paga (`sponsored`), conteúdo gerado por usuários (`ugc`) ou um link não endossado (`nofollow`).** Links editoriais padrão não utilizam nenhum desses atributos.

## O que significa cada atributo de link?

Quando um site linka para outro domínio, ele pode adicionar um valor de `rel` dentro da tag HTML de âncora para qualificar o link para os buscadores:

```html
<a href="[https://example.com/guide](https://example.com/guide)" rel="sponsored">Guia de exemplo</a>
