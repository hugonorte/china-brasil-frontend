<script setup lang="ts">
import type { Livro } from '~/types/content'

const props = withDefaults(
  defineProps<{
    livro: Livro
    /** Carrega a capa sem lazy-loading (use nos primeiros cards visíveis). */
    eager?: boolean
  }>(),
  { eager: false },
)

const categoria = computed(() => getLivroCategoria(props.livro))
const paragrafos = computed(() => getLivroParagrafos(props.livro.descricao))

// Id estável a partir do slug do link de compra (usado em aria-* e âncoras).
const slug = computed(() => props.livro.link_para_compra.replace(/\/+$/, '').split('/').pop() ?? 'livro')
const titleId = computed(() => `livro-${slug.value}-titulo`)
const descId = computed(() => `livro-${slug.value}-descricao`)

// Só mostra o "ler mais" quando o texto realmente passa do recorte.
const isLong = computed(() => props.livro.descricao.length > 220)
const expanded = ref(false)
</script>

<template>
  <article
    :id="`livro-${slug}`"
    class="card-livro"
    :aria-labelledby="titleId"
    data-cy="card-livro"
  >
    <div class="card-livro__stage">
      <img
        :src="livro.image_path"
        :alt="livro.titulo"
        class="card-livro__cover"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
      />
    </div>

    <div class="card-livro__body">
      <div class="card-livro__tags">
        <span class="card-livro__tag">{{ categoria.label }}</span>
        <span v-if="categoria.isKit" class="card-livro__tag card-livro__tag--kit">Kit</span>
        <span v-if="categoria.nivel" class="card-livro__level">Nível {{ categoria.nivel.toLowerCase() }}</span>
      </div>

      <h3 :id="titleId" class="card-livro__title">{{ livro.titulo }}</h3>
      <p v-if="livro.autora" class="card-livro__author">por <strong>{{ livro.autora }}</strong></p>

      <dl v-if="livro.ano_de_publicacao || livro.tamanho" class="card-livro__meta">
        <div v-if="livro.ano_de_publicacao" class="card-livro__meta-item">
          <dt>Ano</dt>
          <dd>{{ livro.ano_de_publicacao }}</dd>
        </div>
        <div v-if="livro.tamanho" class="card-livro__meta-item">
          <dt>Formato</dt>
          <dd>{{ livro.tamanho.replace(' X ', ' × ') }}</dd>
        </div>
      </dl>

      <!-- O texto completo fica sempre no HTML (bom para SEO); só o recorte visual muda. -->
      <div
        :id="descId"
        class="card-livro__description"
        :class="{ 'is-clamped': isLong && !expanded }"
      >
        <p v-for="(paragrafo, index) in paragrafos" :key="index">{{ paragrafo }}</p>
      </div>
      <button
        v-if="isLong"
        type="button"
        class="card-livro__toggle"
        :aria-expanded="expanded"
        :aria-controls="descId"
        @click="expanded = !expanded"
      >
        {{ expanded ? 'Mostrar menos' : 'Ler descrição completa' }}
      </button>

      <div class="card-livro__footer">
        <p v-if="livro.preco" class="card-livro__price" data-cy="card-livro-preco">
          {{ livro.preco }}
        </p>

        <a
          :href="livro.link_para_compra"
          class="card-livro__cta"
          target="_blank"
          rel="noopener"
          data-cy="card-livro-cta"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          Comprar
          <span class="sr-only">{{ livro.titulo }} na livraria virtual (abre em nova aba)</span>
        </a>
      </div>
    </div>
  </article>
</template>

<style lang="scss" scoped>
.card-livro {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background-color: $white;
  border: $border-subtle;
  border-radius: $radius-lg;
  box-shadow: $shadow-soft;
  transition: box-shadow $duration-normal $easing-brand, border-color $duration-normal $easing-brand;

  &:hover,
  &:focus-within {
    border-color: rgba($color-primary-action, 0.28);
    box-shadow: $shadow-card;
  }

  // Área de exibição padronizada com fundo branco uniforme, preservando as proporções
  // originais de livros verticais e kits horizontais sem recorte ou distorção.
  &__stage {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 240px;
    padding: $space-5 $space-6;
    background-color: $white;
    border-bottom: $border-subtle;

    @include respond-to(md) {
      height: 260px;
    }
  }

  &__cover {
    display: block;
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
  }

  // Conteúdo
  &__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: $space-6;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $space-2;
    margin-bottom: $space-3;
  }

  &__tag {
    padding: $space-1 $space-2;
    border-radius: $radius-sm;
    background-color: $surface;
    color: $color-muted-text;
    font-size: $font-size-caption;
    font-weight: $weight-semibold;
    letter-spacing: 0.04em;

    &--kit {
      background-color: rgba($gold-500, 0.2);
      color: $gold-700;
    }
  }

  &__level {
    color: $gold-700;
    font-size: $font-size-caption;
    font-weight: $weight-semibold;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  // Especificidade extra para sobrepor o :deep(h3) do TextContent.
  & &__title {
    margin: 0 0 $space-2;
    color: $color-heading-text;
    font-size: $font-size-heading-md;
    line-height: 1.3;
    text-wrap: balance;
  }

  &__author {
    margin-bottom: $space-4;
    color: $color-muted-text;
    font-size: $font-size-body-sm;

    strong {
      color: $text;
      font-weight: $weight-semibold;
    }
  }

  &__meta {
    display: flex;
    flex-wrap: wrap;
    gap: $space-2;
    margin-bottom: $space-4;
  }

  &__meta-item {
    display: flex;
    gap: $space-1;
    padding: $space-1 $space-3;
    border-radius: $radius-pill;
    background-color: $surface;
    font-size: $font-size-caption;

    dt {
      color: $color-muted-text;

      &::after {
        content: ':';
      }
    }

    dd {
      color: $text;
      font-weight: $weight-semibold;
    }
  }

  &__description {
    color: $color-muted-text;
    font-size: $font-size-body-sm;
    line-height: 1.7;

    p {
      max-width: none;

      & + p {
        margin-top: $space-3;
      }
    }

    &.is-clamped {
      max-height: calc(1.7em * 4);
      overflow: hidden;
      mask-image: linear-gradient(180deg, $black 60%, transparent 100%);
    }
  }

  &__toggle {
    align-self: flex-start;
    margin-top: $space-3;
    margin-bottom: $space-6;
    padding: 0;
    border: none;
    background: none;
    color: $color-primary-action;
    cursor: pointer;
    font-size: $font-size-body-sm;
    font-weight: $weight-semibold;
    text-decoration: underline;
    text-underline-offset: 3px;

    @include focus-ring;
  }

  &__description:not(:has(+ .card-livro__toggle)) {
    margin-bottom: $space-6;
  }

  &__footer {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    margin-top: auto;
    padding-top: $space-4;
    border-top: $border-subtle;
  }

  &__price {
    margin: 0;
    color: $color-heading-text;
    font-family: $font-display;
    font-size: 1.35rem;
    font-weight: $weight-bold;
    line-height: 1.2;
  }

  &__cta {
    @include button-primary;
    width: 100%;

    svg {
      width: 18px;
      height: 18px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>
