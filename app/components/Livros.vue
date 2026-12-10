<script setup lang="ts">
import type { Livro } from '~/types/content'
import livrosData from '~~/livros.json'

// Fotografias reais dos livros publicados pelo CCCB (mesmas imagens em alta resolução da Livraria).
const featuredBookTitles = [
  'Chinês para Brasileiros Vol. 1 com Áudio em MP3 (nível básico)',
  'Português para Chineses Vol. 1',
  'Como Dizer Tudo em Chinês nos Negócios',
  'Aprenda Chinês com a Professora Yuan Aiping (nível básico)',
]

const featuredBooks = featuredBookTitles
  .map((title) => (livrosData as Livro[]).find((livro) => livro.titulo.startsWith(title)))
  .filter((livro): livro is Livro => Boolean(livro))
</script>

<template>
  <section class="livros" data-cy="livros">
    <div class="livros__container">
      <div class="livros__card">
        <div class="livros__text">
          <h2 class="livros__title">Livraria Virtual</h2>
          <p class="livros__description">
            Encontre aqui todo o conteúdo editorial produzido pelo Centro Cultural China-Brasil
          </p>
          <NuxtLink to="/livros-e-publicacoes" class="livros__cta" data-cy="livros-cta">
            Clique aqui e acesse nossa livraria virtual
            <span class="livros__cta-arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <div class="livros__visual">
          <ul class="livros__showcase" aria-label="Livros publicados pelo Centro Cultural China-Brasil">
            <li v-for="livro in featuredBooks" :key="livro.link_para_compra" class="livros__book">
              <NuxtLink to="/livros-e-publicacoes" class="livros__book-link">
                <img
                  :src="livro.image_path"
                  :alt="livro.titulo"
                  class="livros__book-img"
                  loading="lazy"
                  decoding="async"
                />
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.livros {
  @include section-padding;

  &__container {
    @include container;
  }

  &__card {
    display: flex;
    flex-direction: column;
    gap: $space-10;
    position: relative;
    overflow: hidden;
    padding: $space-8;
    background-color: $color-dark-section;
    background-image: radial-gradient(circle at 90% 10%, rgba($gold-500, 0.16), transparent 45%);
    border-radius: $radius-xl;
    box-shadow: $shadow-floating;

    @include respond-to(md) {
      flex-direction: row;
      align-items: center;
      padding: $space-12 $space-16;
      min-height: 440px;
    }
  }

  &__text {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;

    @include respond-to(md) {
      width: 50%;
      padding-right: $space-16;
    }
  }

  &__title {
    color: $white;
    margin-bottom: $space-6;
  }

  &__description {
    max-width: 36ch;
    color: rgba($white, 0.75);
    line-height: 1.8;
    margin-bottom: $space-10;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    gap: $space-2;
    align-self: flex-start;
    font-size: $font-size-body-md;
    font-weight: $weight-medium;
    color: $gold-500;
    transition: color $duration-fast $easing-brand;

    @include focus-ring;

    &:hover {
      color: $gold-300;
      text-decoration: underline;
    }
  }

  &__cta-arrow {
    font-size: 1.2rem;
    line-height: 1;
    transition: transform $duration-fast $easing-brand;
  }

  &__cta:hover &__cta-arrow {
    transform: translateX(4px);
  }

  &__visual {
    position: relative;
    z-index: 2;
    width: 100%;

    @include respond-to(md) {
      width: 50%;
    }
  }

  &__showcase {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: $space-4;
  }

  &__book {
    display: flex;
  }

  &__book-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 170px;
    padding: $space-3;
    background-color: $white;
    border-radius: $radius-lg;
    box-shadow: $shadow-card;
    transition: transform $duration-normal $easing-brand, box-shadow $duration-normal $easing-brand;

    @include focus-ring;

    &:hover,
    &:focus-visible {
      transform: translateY(-3px);
      box-shadow: $shadow-floating;
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;

      &:hover,
      &:focus-visible {
        transform: none;
      }
    }
  }

  &__book-img {
    display: block;
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
  }
}
</style>
