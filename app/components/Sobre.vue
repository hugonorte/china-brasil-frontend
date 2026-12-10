<script setup lang="ts">
// Resumo da home. O perfil completo da fundadora fica em /sobre-a-china-brasil (YuanAipingPerfil).
</script>

<template>
  <section class="sobre" data-cy="sobre" aria-labelledby="sobre-title">
    <div class="sobre__container">
      <h2 id="sobre-title" class="sobre__title">Sobre Yuan Aiping</h2>

      <div class="sobre__row">
        <div class="sobre__col sobre__col--image">
          <img
            src="/img/home/sobre/foto-da-Yuan.jpg"
            alt="Professora Yuan Aiping"
            class="sobre__image"
            width="949"
            height="852"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="sobre__col sobre__col--text">
          <p class="sobre__description">
            Yuan Aiping é professora, autora de mais de 20 obras didáticas e fundadora do Centro Cultural
            China–Brasil Yuan Aiping e da Escola Chinesa Internacional. Radicada no Rio de Janeiro desde
            1997, dedica sua trajetória à difusão do mandarim e à aproximação educacional e cultural entre a
            China e o Brasil.
          </p>
          <p class="sobre__description">
            Recebeu reconhecimentos por sua contribuição à educação e à cultura, entre eles o Título de
            Cidadã do Estado do Rio de Janeiro.
          </p>

          <NuxtLink to="/sobre-a-china-brasil" class="sobre__cta" data-cy="sobre-cta">
            Conheça a trajetória completa
            <span class="sr-only">de Yuan Aiping e do Centro Cultural China-Brasil</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.sobre {
  @include section-padding;

  &__container {
    @include container;
  }

  &__title {
    margin-bottom: $space-8;
  }

  &__row {
    display: flex;
    flex-direction: column;
    gap: $space-8;

    @include respond-to(md) {
      flex-direction: row;
      align-items: flex-start;
      gap: $space-12;
    }
  }

  &__col--image {
    @include respond-to(md) {
      flex: 0 0 320px;
    }
  }

  &__col--text {
    flex: 1;
  }

  &__image {
    width: 100%;
    height: auto;
    border-radius: $radius-lg;
    box-shadow: $shadow-card;

    @include respond-to(md) {
      max-width: 320px;
    }
  }

  &__description {
    color: $color-muted-text;
    max-width: none;

    & + & {
      margin-top: $space-4;
    }
  }

  &__cta {
    @include button-primary;
    margin-top: $space-8;
  }
}
</style>
