<script setup lang="ts"></script>

<template>
  <section class="intercambio" data-cy="intercambio">
    <div class="intercambio__container">
      <div class="intercambio__col intercambio__col--text">
        <h2 class="intercambio__title">Intercâmbio Cultural</h2>
        <p class="intercambio__description">
          A aproximação entre os dois países continua sendo uma parte essencial da nossa identidade. Veja
          alguns projetos de intercâmbio cultural, educacional e institucional entre Brasil e China.
        </p>
      </div>
      <div class="intercambio__col intercambio__col--image">
        <img
          src="/img/home/intercambio/intercambio.avif"
          alt="Projetos de intercâmbio cultural, educacional e institucional entre Brasil e China"
          class="intercambio__image"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.intercambio {
  @include section-padding;

  &__container {
    @include container;
    display: grid;
    gap: $space-8;
    align-items: center;

    @include respond-to(md) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      gap: $space-12;
    }
  }

  &__col--image {
    display: flex;
    justify-content: center;

    @include respond-to(md) {
      justify-content: flex-end;
    }
  }

  &__title {
    margin-bottom: $space-6;
  }

  &__description {
    max-width: $text-width;
    color: $color-muted-text;
  }

  &__image {
    display: block;
    width: 100%;
    max-width: 560px;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: $radius-lg;
    box-shadow: $shadow-card;
  }
}
</style>
