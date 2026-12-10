<script setup lang="ts">
import { desktopNavLinks, navigationMenu } from '~/utils/navigation'
import { WHATSAPP_PHONE_INTL, WHATSAPP_URL } from '~/utils/contact'

const isNavOpen = ref(false)
const isHydrated = ref(false)

function closeNav() {
  isNavOpen.value = false
}

function toggleNav() {
  isNavOpen.value = !isNavOpen.value
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isNavOpen.value) {
    closeNav()
  }
}

watch(isNavOpen, (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  isHydrated.value = true
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="app-header" data-cy="site-header" :data-hydrated="isHydrated ? 'true' : 'false'">
    <div class="app-header__bar">
      <NuxtLink to="/" class="app-header__logo" @click="closeNav">
        <img src="/logo.svg" alt="ChinaBrasil" class="app-header__logo-img" />
      </NuxtLink>

      <nav class="app-header__desktop-nav" data-cy="desktop-nav" aria-label="Menu principal">
        <ul class="app-header__desktop-nav-list">
          <li v-for="link in desktopNavLinks" :key="link.to">
            <NuxtLink :to="link.to" class="app-header__desktop-nav-link" data-cy="desktop-nav-link">{{
              link.label
            }}</NuxtLink>
          </li>
          <li>
            <a
              :href="WHATSAPP_URL"
              class="app-header__whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Fale conosco pelo WhatsApp: ${WHATSAPP_PHONE_INTL}`"
              :title="`WhatsApp ${WHATSAPP_PHONE_INTL}`"
              data-cy="header-whatsapp"
            >
              <span class="app-header__whatsapp-badge" aria-hidden="true">
                <WhatsAppIcon class="app-header__whatsapp-icon" />
              </span>
              <span class="app-header__whatsapp-number">{{ WHATSAPP_PHONE_INTL }}</span>
            </a>
          </li>
        </ul>
      </nav>

      <button
        type="button"
        class="app-header__toggle"
        data-cy="nav-toggle"
        :aria-expanded="isNavOpen ? 'true' : 'false'"
        aria-controls="site-navigation-menu"
        :aria-label="isNavOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'"
        @click="toggleNav"
      >
        <span class="app-header__toggle-bar" aria-hidden="true"></span>
        <span class="app-header__toggle-bar" aria-hidden="true"></span>
        <span class="app-header__toggle-bar" aria-hidden="true"></span>
      </button>
    </div>

    <div
      v-if="isNavOpen"
      class="app-header__backdrop"
      data-cy="nav-backdrop"
      @click="closeNav"
    ></div>

    <nav
      id="site-navigation-menu"
      class="app-header__nav"
      data-cy="site-navigation"
      :data-open="isNavOpen ? 'true' : 'false'"
      aria-label="Menu principal"
    >
      <div class="app-header__nav-head">
        <span class="app-header__nav-title">Menu</span>
        <button
          type="button"
          class="app-header__close"
          data-cy="nav-close"
          aria-label="Fechar menu de navegação"
          @click="closeNav"
        >
          &times;
        </button>
      </div>

      <ul class="app-header__nav-list">
        <AppNavItem
          v-for="item in navigationMenu"
          :key="item.label"
          :item="item"
          @navigate="closeNav"
        />
      </ul>

      <div class="app-header__nav-whatsapp-wrap">
        <a
          :href="WHATSAPP_URL"
          class="app-header__nav-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Fale conosco pelo WhatsApp: ${WHATSAPP_PHONE_INTL}`"
          data-cy="mobile-nav-whatsapp"
          @click="closeNav"
        >
          <span class="app-header__whatsapp-badge" aria-hidden="true">
            <WhatsAppIcon class="app-header__whatsapp-icon" />
          </span>
          <span>{{ WHATSAPP_PHONE_INTL }}</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  position: sticky;
  inset-block-start: 0;
  inset-inline: 0;
  z-index: 100;
  background-color: $color-page-background;
  box-shadow: $shadow-soft;

  &__bar {
    @include container(1480px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-4;
    min-height: 108px;
    padding-block: $space-4;

    @include respond-to(xl) {
      gap: $space-6;
    }
  }

  &__logo {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    height: 100%;
  }

  &__logo-img {
    height: 64px;
    width: auto;

    @include respond-to(xl) {
      height: 76px;
    }
  }

  &__toggle {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    background: none;
    border: none;
    cursor: pointer;

    @include focus-ring;

    @include respond-to(lg) {
      display: none;
    }
  }

  &__desktop-nav {
    display: none;

    @include respond-to(lg) {
      display: block;
    }
  }

  &__desktop-nav-list {
    display: flex;
    align-items: center;
    gap: $space-4;

    @include respond-to(xl) {
      gap: $space-6;
    }
  }

  &__desktop-nav-link {
    font-size: $font-size-body-lg;
    font-weight: $weight-medium;
    color: $color-body-text;
    white-space: nowrap;

    @include focus-ring;

    &:hover,
    &.router-link-active {
      color: $color-primary-action;
    }
  }

  // Atalho do WhatsApp: ícone verde clicável acompanhado do número institucional.
  &__whatsapp {
    display: inline-flex;
    align-items: center;
    gap: $space-2;
    color: $color-heading-text;
    text-decoration: none;
    white-space: nowrap;
    transition: color $duration-normal $easing-brand;

    @include focus-ring;

    &:hover,
    &:focus-visible {
      color: #0e7c66;

      .app-header__whatsapp-badge {
        background-color: #1ebe5d;
        transform: scale(1.06);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;

      &:hover,
      &:focus-visible {
        .app-header__whatsapp-badge {
          transform: none;
        }
      }
    }
  }

  &__whatsapp-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background-color: #25d366;
    color: $white;
    box-shadow: 0 4px 12px rgba(#25d366, 0.35);
    transition: background-color $duration-normal $easing-brand,
      transform $duration-normal $easing-brand;
  }

  &__whatsapp-icon {
    width: 21px;
    height: 21px;
  }

  &__whatsapp-number {
    font-size: $font-size-body-sm;
    font-weight: $weight-semibold;
    letter-spacing: 0.01em;
    font-variant-numeric: tabular-nums;
  }

  &__toggle-bar {
    display: block;
    width: 22px;
    height: 2px;
    background-color: $color-heading-text;
    border-radius: $radius-pill;
  }

  &__backdrop {
    position: fixed;
    inset: 0;
    background-color: rgba($red-950, 0.5);
    z-index: 101;

    @include respond-to(lg) {
      display: none;
    }
  }

  &__nav {
    position: fixed;
    inset-block: 0;
    inset-inline-end: 0;
    z-index: 102;
    width: min(85vw, 320px);
    height: 100%;
    overflow-y: auto;
    background-color: $color-dark-section;
    transform: translateX(100%);
    transition: transform $duration-normal $easing-brand;

    &[data-open='true'] {
      transform: translateX(0);
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }

    @include respond-to(lg) {
      display: none;
    }
  }

  &__nav-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $space-4 $space-5;
    border-bottom: 1px solid rgba($white, 0.12);
  }

  &__nav-title {
    @include visually-hidden;
  }

  &__close {
    margin-left: auto;
    width: 32px;
    height: 32px;
    font-size: 1.5rem;
    line-height: 1;
    color: $white;
    background: none;
    border: none;
    cursor: pointer;

    @include focus-ring;
  }

  &__nav-list {
    padding: 0 $space-5 $space-6;
  }

  &__nav-whatsapp-wrap {
    padding: $space-4 $space-5 $space-8;
    border-top: 1px solid rgba($white, 0.12);
  }

  &__nav-whatsapp {
    display: inline-flex;
    align-items: center;
    gap: $space-3;
    color: $white;
    font-size: $font-size-body-md;
    font-weight: $weight-semibold;
    text-decoration: none;

    @include focus-ring;

    &:hover,
    &:focus-visible {
      color: $gold-300;
    }
  }
}
</style>
