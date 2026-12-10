<script setup lang="ts">
import type { Livro } from '~/types/content'
import livrosData from '~~/livros.json'

definePageMeta({
  layout: 'sections',
})

const livros = livrosData as Livro[]
const colecoes = getLivroColecoes(livros)

const seoTitle = 'Livros para Aprender Mandarim e Português para Chineses | Yuan Aiping'
const seoDescription =
  'Livros didáticos de mandarim para brasileiros e de português para chineses, da coleção da professora Yuan Aiping: cursos do básico ao avançado, kits, mandarim infantil e para negócios.'

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: '/img/livros/livros.avif',
})

const bookstoreUrl = 'https://chinasil.commercesuite.com.br'

const siteUrl = useRequestURL().origin
const pageUrl = `${siteUrl}/livros-e-publicacoes`
const organizationId = `${siteUrl}/#organization`

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'EducationalOrganization'],
      '@id': organizationId,
      name: 'Centro Cultural China-Brasil Yuan Aiping',
      url: siteUrl,
      logo: `${siteUrl}/logo.svg`,
    },
    {
      '@type': 'CollectionPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: seoTitle,
      description: seoDescription,
      mainEntity: { '@id': `${pageUrl}#catalogo` },
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#catalogo`,
      name: 'Livros didáticos do Centro Cultural China-Brasil Yuan Aiping',
      numberOfItems: livros.length,
      itemListElement: livros.map((livro, index) => {
        const categoria = getLivroCategoria(livro)
        return {
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Book',
            name: livro.titulo,
            url: livro.link_para_compra,
            image: livro.image_path,
            description: getLivroParagrafos(livro.descricao).join(' '),
            genre: categoria.label,
            ...(categoria.nivel && { educationalLevel: categoria.nivel }),
            inLanguage: categoria.tema === 'portugues' ? ['pt-BR', 'zh'] : ['zh', 'pt-BR'],
            ...(livro.autora && { author: { '@type': 'Person', name: livro.autora } }),
            ...(livro.ano_de_publicacao && { datePublished: String(livro.ano_de_publicacao) }),
            publisher: { '@id': organizationId },
          },
        }
      }),
    },
  ],
}

useHead({
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(structuredData) }],
})
</script>

<template>
  <SectionTitle title="Livros e Publicações" img="/img/livros/livros.avif" />
  <TextContent>
    <!-- 1. Introdução: responde diretamente "quais livros vocês publicam" (AEO). -->
    <section class="page-section" aria-labelledby="intro-title">
      <p class="text-caption">Material didático próprio</p>
      <h2 id="intro-title">
        Livros e materiais didáticos desenvolvidos a partir de décadas de experiência no ensino de mandarim e
        português.
      </h2>
      <p class="page-section__lead">
        Conheça a coleção de livros e materiais didáticos da professora <strong>Yuan Aiping</strong>,
        desenvolvida com base em sua ampla experiência no ensino de idiomas e na comunicação intercultural
        entre Brasil e China. A coleção reúne cursos de <strong>mandarim para brasileiros</strong>, do nível
        básico ao avançado, livros de exercícios, cadernos de caligrafia, materiais infantis, mandarim para
        negócios e viagens, além de livros de <strong>português do Brasil para chineses</strong>.
      </p>
      <a :href="bookstoreUrl" class="page-section__cta" target="_blank" rel="noopener">
        Acesse nossa livraria virtual
        <span class="sr-only">(abre em nova aba)</span>
      </a>
    </section>

    <!-- 2. Catálogo organizado por coleção e nível -->
    <section class="page-section" aria-labelledby="catalog-title">
      <div class="catalog__header">
        <h2 id="catalog-title">Nossos livros</h2>
        <p class="catalog__count">{{ livros.length }} títulos</p>
      </div>

      <div class="collections" data-cy="catalogo-livros">
        <section
          v-for="(colecao, colIndex) in colecoes"
          :key="colecao.id"
          class="collection"
          :aria-labelledby="`colecao-${colecao.id}`"
        >
          <header class="collection__header">
            <div>
              <h3 :id="`colecao-${colecao.id}`" class="collection__title">{{ colecao.titulo }}</h3>
              <p class="collection__subtitle">{{ colecao.subtitulo }}</p>
            </div>
            <p class="collection__count">
              {{ colecao.livros.length }} {{ colecao.livros.length === 1 ? 'título' : 'títulos' }}
            </p>
          </header>

          <ul class="catalog">
            <li
              v-for="(livro, index) in colecao.livros"
              :key="livro.link_para_compra"
              class="catalog__item"
            >
              <CardLivro :livro="livro" :eager="colIndex === 0 && index < 3" />
            </li>
          </ul>
        </section>
      </div>
    </section>

    <!-- 3. Produção editorial -->
    <section class="page-section" aria-labelledby="books-title">
      <p class="text-caption">Produção editorial</p>
      <h2 id="books-title">Seu livro produzido na China, com acompanhamento em português</h2>
      <p class="page-section__lead">
        Intermediamos a produção gráfica e a impressão de livros na China para editoras e autores que buscam
        custos mais competitivos sem abrir mão da qualidade. Cuidamos da conversa com a gráfica, do
        orçamento à aprovação das provas, e mantemos você informado em português em cada etapa, para que o
        projeto chegue às suas mãos como foi planejado.
      </p>
      <NuxtLink to="/contato?assunto=producao-grafica-china" class="page-section__cta-subtle">
        Solicite um orçamento para produção gráfica
      </NuxtLink>
    </section>

    <!-- 4. CTA -->
    <section class="cta-section" aria-labelledby="cta-title">
      <h2 id="cta-title">Visite a nossa livraria virtual</h2>
      <p>
        Todos os títulos, kits e materiais complementares reunidos em um só lugar.
      </p>
      <a :href="bookstoreUrl" class="cta-section__button" target="_blank" rel="noopener">
        Acesse a livraria virtual
        <span class="sr-only">(abre em nova aba)</span>
      </a>
    </section>
  </TextContent>
</template>

<style lang="scss" scoped>
.page-section {
  margin-bottom: $space-16;

  @include respond-to(md) {
    margin-bottom: $space-20;
  }

  h2 {
    margin-bottom: $space-4;
  }

  .text-caption {
    margin-bottom: $space-2;
  }

  &__lead {
    margin-bottom: $space-4;
    font-size: $font-size-body-lg;
    color: $color-muted-text;
  }

  &__cta {
    @include button-primary;
    margin-top: $space-4;
    white-space: normal;
  }

  &__cta-subtle {
    display: inline-flex;
    align-items: center;
    margin-top: $space-4;
    padding: $space-3 $space-6;
    border: 1.5px solid $color-primary-action;
    border-radius: $radius-pill;
    color: $color-primary-action;
    font-size: $font-size-body-sm;
    font-weight: $weight-semibold;
    text-decoration: none;
    transition: background-color $duration-normal $easing-brand, color $duration-normal $easing-brand;

    @include focus-ring;

    &:hover,
    &:focus-visible {
      background-color: $color-primary-action;
      color: $white;
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
}

.collections {
  display: flex;
  flex-direction: column;
  gap: $space-12;
}

.collection {
  &__header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: $space-2 $space-4;
    padding-bottom: $space-4;
    margin-bottom: $space-6;
    border-bottom: $border-subtle;
  }

  // Especificidade extra para sobrepor o :deep(h3) do TextContent.
  & &__title {
    margin: 0 0 $space-1;
    color: $color-heading-text;
    font-size: $font-size-heading-md;
  }

  & &__subtitle {
    margin: 0;
    max-width: none;
    color: $color-muted-text;
    font-size: $font-size-body-sm;
  }

  &__count {
    margin: 0;
    width: auto;
    color: $color-muted-text;
    font-size: $font-size-caption;
    font-weight: $weight-semibold;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
}

.catalog {
  display: grid;
  gap: $space-6;

  @include respond-to(md) {
    grid-template-columns: repeat(2, 1fr);
  }

  @include respond-to(xl) {
    grid-template-columns: repeat(3, 1fr);
    gap: $space-8;
  }

  &__header {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: $space-2 $space-4;
    margin-bottom: $space-8;

    h2 {
      margin: 0;
    }
  }

  &__count {
    width: auto;
    color: $color-muted-text;
    font-size: $font-size-body-sm;
    font-weight: $weight-semibold;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
}

.cta-section {
  padding: $space-8;
  border-radius: $radius-xl;
  background-color: $color-dark-section;
  text-align: center;

  @include respond-to(md) {
    padding: $space-12;
  }

  h2 {
    margin: 0 0 $space-4;
    color: $white;
  }

  p {
    margin: 0 auto $space-8;
    color: rgba(255, 255, 255, 0.8);
  }

  &__button {
    @include button-accent;
    white-space: normal;
  }
}
</style>
