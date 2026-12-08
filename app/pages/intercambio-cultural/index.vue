<script setup lang="ts">
definePageMeta({
  layout: 'sections',
})

const seoTitle = 'Intercâmbio Cultural Brasil–China | Centro Cultural China-Brasil'
const seoDescription =
  'Espaço dedicado às iniciativas de intercâmbio cultural, projetos artísticos e exposições entre o Brasil e a China.'

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: '/img/home/intercambio/intercambio.avif',
})

interface CulturalProject {
  id: string
  category: string
  year?: string
  title: string
  summary: string
  image?: string
  imageAlt?: string
}

interface ArtistHighlight {
  name: string
  role: string
  bio: string
  image?: string
  imageAlt?: string
  works?: Array<{
    title: string
    caption?: string
    image: string
    imageAlt: string
  }>
}

// CONTEÚDO PENDENTE: preencher somente após aprovação do material definitivo
// (projetos artísticos, exposições e iniciativas de intercâmbio cultural Brasil–China).
// Enquanto estiver vazio, a página exibe apenas o aviso "Página em construção".
const culturalProjects: CulturalProject[] = []

// CONTEÚDO PENDENTE: espaço preparado para destaque de artista convidado
// (ex.: material do artista Liu Yining, a ser inserido apenas após aprovação).
const featuredArtist: ArtistHighlight | null = null

const hasApprovedContent = computed(
  () => culturalProjects.length > 0 || featuredArtist !== null,
)
</script>

<template>
  <SectionTitle title="Intercâmbio Cultural" img="/img/home/intercambio/intercambio.avif" />
  <TextContent>
    <!-- Estado atual: página simples enquanto o conteúdo definitivo não é publicado -->
    <section
      v-if="!hasApprovedContent"
      class="page-section status-section"
      aria-labelledby="construction-title"
      data-cy="intercambio-construcao"
    >
      <div class="status-card">
        <p class="text-caption">Intercâmbio Cultural Brasil–China</p>
        <h2 id="construction-title" class="status-card__title">Página em construção</h2>
        <p class="status-card__text">
          Estamos preparando este espaço para reunir conteúdos sobre o intercâmbio cultural entre o Brasil e a
          China, incluindo projetos artísticos e exposições.
        </p>
        <NuxtLink to="/contato?assunto=intercambio" class="status-card__cta">
          Falar sobre intercâmbio cultural
        </NuxtLink>
      </div>
    </section>

    <!-- Estrutura preparada para conteúdo futuro aprovado (projetos artísticos e exposições) -->
    <template v-else>
      <section
        v-if="culturalProjects.length"
        class="page-section"
        aria-labelledby="projects-title"
      >
        <p class="text-caption">Projetos e exposições</p>
        <h2 id="projects-title">Iniciativas de intercâmbio cultural Brasil–China</h2>

        <ul class="exchange-grid">
          <li v-for="project in culturalProjects" :key="project.id" class="exchange-card">
            <img
              v-if="project.image"
              :src="project.image"
              :alt="project.imageAlt || project.title"
              class="exchange-card__image"
              loading="lazy"
              decoding="async"
            />
            <div class="exchange-card__body">
              <p class="exchange-card__meta">
                <span>{{ project.category }}</span>
                <span v-if="project.year"> · {{ project.year }}</span>
              </p>
              <h3 class="exchange-card__title">{{ project.title }}</h3>
              <p class="exchange-card__summary">{{ project.summary }}</p>
            </div>
          </li>
        </ul>
      </section>

      <section
        v-if="featuredArtist"
        class="page-section artist-feature"
        aria-labelledby="artist-title"
      >
        <div class="artist-feature__intro">
          <img
            v-if="featuredArtist.image"
            :src="featuredArtist.image"
            :alt="featuredArtist.imageAlt || featuredArtist.name"
            class="artist-feature__photo"
            loading="lazy"
            decoding="async"
          />
          <div>
            <p class="text-caption">Arte e cultura</p>
            <h2 id="artist-title">{{ featuredArtist.name }}</h2>
            <p class="artist-feature__role">{{ featuredArtist.role }}</p>
            <p class="artist-feature__bio">{{ featuredArtist.bio }}</p>
          </div>
        </div>

        <ul v-if="featuredArtist.works?.length" class="artist-feature__gallery">
          <li v-for="work in featuredArtist.works" :key="work.title" class="artist-feature__work">
            <figure>
              <img :src="work.image" :alt="work.imageAlt" loading="lazy" decoding="async" />
              <figcaption>{{ work.caption || work.title }}</figcaption>
            </figure>
          </li>
        </ul>
      </section>

      <section class="cta-section" aria-labelledby="exchange-cta-title">
        <h2 id="exchange-cta-title">Quer propor um projeto cultural entre Brasil e China?</h2>
        <p>
          Entre em contato com a nossa equipe para conversar sobre exposições, parcerias culturais e projetos
          educacionais.
        </p>
        <NuxtLink to="/contato?assunto=intercambio" class="cta-section__button">
          Falar com nossa equipe
        </NuxtLink>
      </section>
    </template>
  </TextContent>
</template>

<style lang="scss" scoped>
.page-section {
  margin-bottom: $space-16;

  @include respond-to(md) {
    margin-bottom: $space-20;
  }

  .text-caption {
    margin-bottom: $space-2;
  }
}

.status-section {
  padding-block: $space-6 $space-10;
}

.status-card {
  max-width: 720px;
  margin-inline: auto;
  padding: $space-8 $space-6;
  background-color: $surface;
  border: $border-subtle;
  border-top: 4px solid $color-highlight;
  border-radius: $radius-xl;
  text-align: center;

  @include respond-to(md) {
    padding: $space-12 $space-10;
  }

  & &__title {
    margin: 0 0 $space-4;
    color: $color-heading-text;
  }

  & &__text {
    max-width: 56ch;
    margin: 0 auto $space-8;
    color: $color-muted-text;
    font-size: $font-size-body-lg;
    line-height: 1.65;
  }

  &__cta {
    @include button-primary;
  }
}

.exchange-grid {
  display: grid;
  gap: $space-6;
  margin-top: $space-8;

  @include respond-to(md) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @include respond-to(xl) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.exchange-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: $white;
  border: $border-subtle;
  border-radius: $radius-lg;
  box-shadow: $shadow-soft;

  &__image {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }

  &__body {
    padding: $space-6;
  }

  &__meta {
    margin-bottom: $space-2;
    color: $gold-700;
    font-size: $font-size-caption;
    font-weight: $weight-semibold;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  & &__title {
    margin: 0 0 $space-3;
    color: $color-heading-text;
    font-size: $font-size-heading-md;
  }

  & &__summary {
    max-width: none;
    color: $color-muted-text;
    font-size: $font-size-body-sm;
    line-height: 1.65;
  }
}

.artist-feature {
  padding: $space-8 $space-6;
  background-color: $surface;
  border-radius: $radius-xl;

  @include respond-to(md) {
    padding: $space-10;
  }

  &__intro {
    display: grid;
    gap: $space-8;
    align-items: center;

    @include respond-to(md) {
      grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
    }
  }

  &__photo {
    width: 100%;
    border-radius: $radius-lg;
    box-shadow: $shadow-card;
    object-fit: cover;
  }

  &__role {
    margin-bottom: $space-4;
    color: $gold-700;
    font-size: $font-size-body-sm;
    font-weight: $weight-semibold;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  &__bio {
    max-width: none;
    color: $color-muted-text;
    line-height: 1.75;
  }

  &__gallery {
    display: grid;
    gap: $space-6;
    margin-top: $space-8;

    @include respond-to(md) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  &__work {
    figure {
      margin: 0;
    }

    img {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: $radius-md;
      box-shadow: $shadow-soft;
    }

    figcaption {
      margin-top: $space-2;
      color: $color-muted-text;
      font-size: $font-size-caption;
    }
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
  }
}
</style>
