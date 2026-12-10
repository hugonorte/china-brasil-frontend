<script setup lang="ts">
import type { PartnerLogo } from '~/types/content'

defineProps<{
  logos: PartnerLogo[]
}>()
</script>

<template>
  <ul class="logo-strip">
    <li v-for="logo in logos" :key="logo.name" class="logo-strip__item">
      <component
        :is="logo.href ? 'a' : 'span'"
        :href="logo.href"
        :target="logo.href ? '_blank' : undefined"
        :rel="logo.href ? 'noopener' : undefined"
        class="logo-strip__link"
      >
        <img
          :src="logo.src"
          :alt="logo.name"
          :title="logo.name"
          class="logo-strip__img"
          loading="lazy"
          width="140"
          height="140"
        />
      </component>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
// Os logos são quadrados (140×140) com fundo branco e margem interna própria,
// por isso o tamanho é controlado pela largura da célula, não pela altura.
.logo-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $space-4;
  align-items: center;

  @include respond-to(md) {
    grid-template-columns: repeat(4, 1fr);
  }

  @include respond-to(lg) {
    grid-template-columns: repeat(6, 1fr);
  }

  &__link {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $space-2;

    @include focus-ring;
  }

  // Logotipos sempre exibidos em suas cores originais, preservando proporções.
  &__img {
    display: block;
    width: 100%;
    max-width: 140px;
    height: auto;
    object-fit: contain;
    transition: transform $duration-normal $easing-brand;

    &:hover {
      transform: translateY(-2px);
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;

      &:hover {
        transform: none;
      }
    }
  }
}
</style>
