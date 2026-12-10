<script setup lang="ts">
// Perfil completo da fundadora, usado na página /sobre-a-china-brasil.
// Conteúdo: conteudo/Apresentação da Yuan Aiping 2026.docx (texto integral).

interface TextPart {
  text: string
  lang?: string
  cite?: boolean
}

interface Recognition {
  id: string
  title: string
  year?: number
  parts: TextPart[]
  /** Caminho da imagem do certificado ou da placa (coluna esquerda). */
  certificateImage: string | null
  certificateAlt: string
  certificatePlaceholder: string
  /** Caminho da fotografia da ocasião correspondente (coluna direita). */
  photoImage: string | null
  photoAlt: string
  photoPlaceholder: string
}

interface Publication {
  prefix?: string
  title: string
  detail?: string
}

const roles = [
  'Professora',
  'Autora',
  'Fundadora de instituições de ensino',
  'Intercâmbio cultural China–Brasil',
]

// Exibir exclusivamente as 3 homenagens aprovadas.
// Cada homenagem possui dois arquivos independentes: certificado/placa (esquerda)
// e foto correspondente da ocasião (direita), com legenda em português como texto HTML abaixo.
// Deixar `null` nos caminhos de imagem até os arquivos finais serem adicionados em public/img/sobre/.
const recognitions: Recognition[] = [
  {
    id: 'escola-modelo',
    // Ano a conferir no acervo antes de acrescentar à legenda. A tradução em português é descritiva.
    // Usar a foto original da professora com a placa e uma foto de detalhe da placa
    // (ou identificar explicitamente caso se utilize reconstrução digital).
    title: 'Escola Modelo de Ensino da Língua Chinesa',
    parts: [
      {
        text: 'O Centro Cultural China–Brasil Yuan Aiping recebeu o reconhecimento de Escola Modelo de Ensino da Língua Chinesa (',
      },
      { text: '华文教育示范学校', lang: 'zh-Hans' },
      {
        text: '), concedido pelo Gabinete de Assuntos dos Chineses no Exterior do Conselho de Estado da República Popular da China.',
      },
    ],
    certificateImage: '/img/sobre/homenagem01_placa.avif',
    certificateAlt: 'Detalhe da placa Escola Modelo de Ensino da Língua Chinesa',
    certificatePlaceholder: 'Detalhe da placa (imagem pendente)',
    photoImage: '/img/sobre/homenagem01.avif',
    photoAlt: 'Professora Yuan Aiping com a placa Escola Modelo de Ensino da Língua Chinesa',
    photoPlaceholder: 'Foto original da professora com a placa (imagem pendente)',
  },
  {
    id: 'cidada-estado-rj-2017',
    title: 'Título de Cidadã do Estado do Rio de Janeiro — 2017',
    year: 2017,
    parts: [
      {
        text: 'Em 2017, a professora Yuan Aiping recebeu o Título de Cidadã do Estado do Rio de Janeiro, concedido pela Assembleia Legislativa do Estado do Rio de Janeiro (ALERJ), por iniciativa do deputado estadual Gustavo Tutuca.',
      },
    ],
    certificateImage: '/img/sobre/homenagem02_placa.avif',
    certificateAlt: 'Certificado do Título de Cidadã do Estado do Rio de Janeiro concedido pela ALERJ em 2017',
    certificatePlaceholder: 'Certificado / diploma (imagem pendente)',
    photoImage: '/img/sobre/homenagem02.avif',
    photoAlt: 'Cerimônia de entrega do Título de Cidadã do Estado do Rio de Janeiro na ALERJ em 2017',
    photoPlaceholder: 'Foto da ocasião (imagem pendente)',
  },
  {
    id: 'premio-destaque-2023',
    title: 'Prêmio Destaque — Idiomas Esperanto e Mandarim — 2023',
    year: 2023,
    parts: [
      {
        text: 'Em 15 de dezembro de 2023, a professora Yuan Aiping foi homenageada pela vereadora Luciana Novaes com o Prêmio Destaque — Idiomas Esperanto e Mandarim, em reconhecimento à sua contribuição para a difusão da língua chinesa, da educação e da cultura no Brasil.',
      },
    ],
    certificateImage: '/img/sobre/homenagem03_placa.avif',
    certificateAlt: 'Certificado do Prêmio Destaque — Idiomas Esperanto e Mandarim (2023)',
    certificatePlaceholder: 'Certificado / placa (imagem pendente)',
    photoImage: '/img/sobre/homenagem03.avif',
    photoAlt: 'Foto da entrega do Prêmio Destaque — Idiomas Esperanto e Mandarim em dezembro de 2023',
    photoPlaceholder: 'Foto da ocasião (imagem pendente)',
  },
]

const publications: Publication[] = [
  {
    title: 'Chinês para Brasileiros',
    detail: 'volumes 1, 2 e 3; coleção apresentada como uma das primeiras obras didáticas de chinês lançadas no Brasil.',
  },
  { title: 'Livro de Exercícios e Testes Complementares' },
  { title: 'Português para Chineses', detail: 'volumes 1 e 2.' },
  { title: 'Eu Vou para a China', detail: 'volumes 1 e 2; guia prático de chinês para brasileiros.' },
  {
    title: 'Chinês com a Professora Yuan Aiping',
    detail: 'material multimídia com DVD, quatro CDs e duas apostilas.',
  },
  {
    title: 'Aprenda Chinês com a Professora Yuan Aiping',
    detail: 'coleção de nove livros em três níveis; e coleção de nível intermediário em quatro livros.',
  },
  {
    title: 'Como Dizer Tudo em Chinês; Como Dizer Tudo em Chinês nos Negócios; Como Dizer Tudo em Chinês nas Viagens',
    detail: 'Editora Campus.',
  },
  {
    title: 'Curso Conciso da Língua Portuguesa',
    detail:
      'volumes 1 e 2, Shanghai Foreign Language Education Press; obra pioneira dedicada ao português do Brasil na China.',
  },
  {
    title: 'Brincando e Aprendendo Chinês com a Professora Yuan',
    detail: 'coleção multimídia de seis livros.',
  },
  { prefix: 'Cotradutora de', title: 'China Made in Brasil', detail: 'Editora Babilônia.' },
]

// Dados estruturados da pessoa (AEO: "quem é Yuan Aiping").
const siteUrl = useRequestURL().origin

const personData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteUrl}/#yuan-aiping`,
  name: 'Yuan Aiping',
  alternateName: '袁爱平',
  image: `${siteUrl}/img/home/sobre/foto-da-Yuan.jpg`,
  jobTitle: ['Professora', 'Autora', 'Fundadora e diretora-geral da Escola Chinesa Internacional'],
  description:
    'Professora e autora de mais de 20 obras didáticas publicadas no Brasil e na China, fundadora do Centro Cultural China–Brasil Yuan Aiping e da Escola Chinesa Internacional.',
  birthPlace: { '@type': 'Country', name: 'China' },
  homeLocation: { '@type': 'City', name: 'Rio de Janeiro' },
  knowsLanguage: ['zh', 'pt-BR', 'en'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Hebei Normal University' },
    { '@type': 'CollegeOrUniversity', name: 'Universidade Federal do Rio de Janeiro (UFRJ)' },
    { '@type': 'CollegeOrUniversity', name: 'Universidade do Estado do Rio de Janeiro (UERJ)' },
  ],
  worksFor: { '@id': `${siteUrl}/#organization`, name: 'Centro Cultural China–Brasil Yuan Aiping' },
  award: recognitions.map((item) =>
    `${item.title}: ${item.parts.map((part) => part.text).join('')}`,
  ),
}

useHead({
  script: [{ key: 'ld-yuan-aiping', type: 'application/ld+json', innerHTML: JSON.stringify(personData) }],
})
</script>

<template>
  <section class="perfil-yuan" id="yuan-aiping" data-cy="perfil-yuan" aria-labelledby="perfil-yuan-title">
    <div class="perfil-yuan__container">
      <!-- Apresentação -->
      <div class="perfil-yuan__intro">
        <figure class="perfil-yuan__portrait">
          <span class="perfil-yuan__watermark" aria-hidden="true">袁爱平</span>
          <div class="perfil-yuan__frame">
            <img
              src="/img/home/sobre/foto-da-Yuan.jpg"
              alt="Professora Yuan Aiping sorrindo em seu escritório, ao lado das bandeiras do Brasil e da China"
              class="perfil-yuan__image"
              width="949"
              height="852"
              loading="lazy"
              decoding="async"
            />
          </div>
          <p class="perfil-yuan__badge" aria-hidden="true">
            <strong>Rio de Janeiro</strong>
            <span>desde 1997</span>
          </p>
          <figcaption class="sr-only">Yuan Aiping, fundadora do Centro Cultural China–Brasil Yuan Aiping.</figcaption>
        </figure>

        <div class="perfil-yuan__content">
          <p class="perfil-yuan__eyebrow">Nossa fundadora</p>
          <h2 id="perfil-yuan-title" class="perfil-yuan__title">
            Yuan Aiping
            <span class="perfil-yuan__title-zh" lang="zh-Hans">袁爱平</span>
          </h2>

          <ul class="perfil-yuan__roles" aria-label="Atuação">
            <li v-for="role in roles" :key="role">{{ role }}</li>
          </ul>

          <h3 class="perfil-yuan__subheading">Apresentação</h3>
          <div class="perfil-yuan__text">
            <p class="perfil-yuan__lead">
              Nascida na China e radicada no Rio de Janeiro desde 1997, Yuan Aiping construiu uma trajetória
              dedicada à educação, ao ensino de idiomas e à aproximação cultural entre a China e o Brasil.
            </p>
            <p>
              Professora e autora de <strong>mais de 20 obras publicadas</strong> nos dois países, é
              fundadora do <strong>Centro Cultural China–Brasil Yuan Aiping</strong> e da
              <strong>Escola Chinesa Internacional</strong>, da qual é diretora-geral.
            </p>
          </div>
        </div>
      </div>

      <!-- Biografia detalhada em largura ampla abaixo da foto e apresentação breve -->
      <div class="perfil-yuan__bio">
        <p>
          Graduada em Língua e Literatura Inglesa pela Hebei Normal University, lecionou inglês na China
          durante 13 anos. No Brasil, aprofundou seus estudos de língua portuguesa na Universidade Federal
          do Rio de Janeiro (UFRJ) e na Universidade do Estado do Rio de Janeiro (UERJ), obtendo, em 2001,
          certificação de proficiência em português para estrangeiros. Também atuou como professora de
          chinês na UniverCidade, no Rio de Janeiro.
        </p>
        <p>
          Em 2004, fundou o Centro Cultural China–Brasil Yuan Aiping, cuja trajetória chegou a reunir cinco
          unidades, incluindo polos em Pequim e Xangai. Atualmente, Xangai é a filial em funcionamento na
          China; Pequim integra a trajetória histórica da instituição.
        </p>
        <p>
          Por meio do ensino do mandarim a brasileiros e do português a chineses, além da elaboração de
          materiais didáticos e da realização de atividades culturais, tem contribuído para fortalecer o
          diálogo entre os dois países.
        </p>
        <p>
          Sua produção editorial inclui coleções pioneiras voltadas ao ensino do chinês no Brasil e do
          português brasileiro na China, materiais para diferentes níveis de aprendizagem e obras de
          comunicação prática para viagens e negócios.
        </p>
      </div>

      <!-- Reconhecimentos e homenagens (seção própria) -->
      <section
        class="perfil-yuan__awards-section"
        aria-labelledby="perfil-yuan-awards-title"
        data-cy="perfil-yuan-awards"
      >
        <p class="perfil-yuan__eyebrow">Reconhecimentos</p>
        <h3 id="perfil-yuan-awards-title" class="perfil-yuan__section-title">
          Reconhecimentos e homenagens
        </h3>

        <div class="perfil-yuan__awards-list">
          <article
            v-for="item in recognitions"
            :key="item.id"
            class="award-card"
            :aria-labelledby="`award-${item.id}-title`"
            data-cy="award-card"
          >
            <header class="award-card__header">
              <time v-if="item.year" class="award-card__year" :datetime="String(item.year)">
                {{ item.year }}
              </time>
              <h4 :id="`award-${item.id}-title`" class="award-card__title">{{ item.title }}</h4>
            </header>

            <div class="award-card__media">
              <div class="award-card__slot">
                <img
                  v-if="item.certificateImage"
                  :src="item.certificateImage"
                  :alt="item.certificateAlt"
                  class="award-card__img"
                  loading="lazy"
                  decoding="async"
                />
                <div v-else class="award-card__placeholder" aria-label="Espaço reservado para certificado ou placa">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <span>{{ item.certificatePlaceholder }}</span>
                </div>
              </div>

              <div class="award-card__slot">
                <img
                  v-if="item.photoImage"
                  :src="item.photoImage"
                  :alt="item.photoAlt"
                  class="award-card__img"
                  loading="lazy"
                  decoding="async"
                />
                <div v-else class="award-card__placeholder" aria-label="Espaço reservado para fotografia da ocasião">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <span>{{ item.photoPlaceholder }}</span>
                </div>
              </div>
            </div>

            <p class="award-card__caption">
              <template v-for="(part, index) in item.parts" :key="index">
                <cite v-if="part.cite">{{ part.text }}</cite>
                <span v-else-if="part.lang" :lang="part.lang">{{ part.text }}</span>
                <template v-else>{{ part.text }}</template>
              </template>
            </p>
          </article>
        </div>
      </section>

      <!-- Publicações e obras selecionadas -->
      <section class="perfil-yuan__card perfil-yuan__card--books" aria-labelledby="perfil-yuan-books-title">
        <h3 id="perfil-yuan-books-title" class="perfil-yuan__card-title">Publicações e obras selecionadas</h3>
        <ul class="perfil-yuan__books">
          <li v-for="book in publications" :key="book.title" class="perfil-yuan__book">
            <svg
              class="perfil-yuan__book-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 0A2 2 0 0 0 6 22h13" />
            </svg>
            <p>
              <template v-if="book.prefix">{{ `${book.prefix} ` }}</template>
              <cite class="perfil-yuan__book-title">{{ book.title }}</cite>
              <template v-if="book.detail"> — {{ book.detail }}</template>
            </p>
          </li>
        </ul>
        <NuxtLink to="/livros-e-publicacoes" class="perfil-yuan__books-link" data-cy="perfil-yuan-livros-link">
          Conheça os livros da coleção
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </section>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.perfil-yuan {
  position: relative;
  padding-top: $space-4;
  margin-bottom: $space-16;
  overflow: hidden;

  @include respond-to(md) {
    margin-bottom: $space-20;
  }

  // Os seletores dos elementos usam "& &__" (.perfil-yuan .perfil-yuan__x) para vencer
  // os estilos :deep(h2/h3/p) do TextContent, onde este componente é renderizado.

  // ---------------------------------------------------------------- Apresentação
  & &__intro {
    display: grid;
    gap: $space-10;

    @include respond-to(lg) {
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: $space-12;
      align-items: center;
    }
  }

  & &__portrait {
    position: relative;
    max-width: 440px;
    margin: 0 auto;
    width: 100%;
    padding: 0 $space-4 $space-6 0;

    @include respond-to(lg) {
      margin: 0;
    }
  }

  // Nome em chinês na vertical, como um selo atrás da foto.
  & &__watermark {
    position: absolute;
    top: -$space-4;
    right: -$space-2;
    z-index: 0;
    color: rgba($gold-600, 0.18);
    font-size: clamp(4rem, 12vw, 7rem);
    font-weight: $weight-bold;
    line-height: 1;
    writing-mode: vertical-rl;
    pointer-events: none;
    user-select: none;
  }

  & &__frame {
    position: relative;
    z-index: 1;

    // Moldura dourada deslocada.
    &::before {
      content: '';
      position: absolute;
      inset: $space-4 (-$space-4) (-$space-4) $space-4;
      z-index: -1;
      border: 2px solid $gold-600;
      border-radius: $radius-xl;
    }
  }

  & &__image {
    display: block;
    width: 100%;
    height: auto;
    // Proporção nativa da foto (949x852): um recorte vertical (4:5) cortava
    // os ombros ou as bandeiras do Brasil e da China.
    aspect-ratio: 949 / 852;
    object-fit: cover;
    object-position: center;
    border-radius: $radius-xl;
    box-shadow: $shadow-card;
  }

  & &__badge {
    position: absolute;
    left: -$space-2;
    bottom: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    width: auto;
    max-width: none;
    padding: $space-3 $space-5;
    background-color: $red-900;
    border-radius: $radius-md;
    box-shadow: $shadow-floating;
    color: $white;
    line-height: 1.3;

    strong {
      font-family: $font-display;
      font-size: $font-size-body-lg;
    }

    span {
      color: $gold-300;
      font-size: $font-size-caption;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
  }

  & &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: $space-3;
    margin-bottom: $space-3;
    color: $gold-700;
    font-size: $font-size-caption;
    font-weight: $weight-semibold;
    letter-spacing: 0.14em;
    text-transform: uppercase;

    &::before {
      content: '';
      width: $space-8;
      height: 1px;
      background-color: currentColor;
    }
  }

  & &__title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: $space-2 $space-4;
    margin: 0 0 $space-5;
    font-size: $font-size-display-lg;
    line-height: 1.05;
  }

  & &__title-zh {
    color: $red-700;
    font-family: $font-body;
    font-size: 0.55em;
    font-weight: $weight-medium;
    letter-spacing: 0.08em;
  }

  & &__roles {
    display: flex;
    flex-wrap: wrap;
    gap: $space-2;
    margin-bottom: $space-10;

    li {
      padding: $space-1 $space-3;
      background-color: $white;
      border: $border-subtle;
      border-radius: $radius-pill;
      color: $red-900;
      font-size: $font-size-body-sm;
      font-weight: $weight-medium;
    }
  }

  & &__subheading {
    margin: 0 0 $space-4;
    color: $color-muted-text;
    font-family: $font-body;
    font-size: $font-size-caption;
    font-weight: $weight-semibold;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  & &__text {
    display: grid;
    gap: $space-4;
    max-width: 68ch;

    p {
      max-width: none;
      color: $color-muted-text;
      line-height: 1.75;
    }

    strong {
      color: $color-body-text;
      font-weight: $weight-semibold;
    }
  }

  // Seletor composto para vencer a regra `.perfil-yuan__text p`.
  & &__text &__lead {
    padding-left: $space-5;
    border-left: 3px solid $gold-600;
    color: $color-heading-text;
    font-family: $font-display;
    font-size: $font-size-heading-md;
    line-height: 1.5;
  }

  & &__bio {
    display: grid;
    gap: $space-5 $space-10;
    margin-top: $space-10;
    padding-top: $space-8;
    border-top: $border-subtle;

    @include respond-to(md) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    p {
      max-width: none;
      color: $color-muted-text;
      font-size: $font-size-body-md;
      line-height: 1.75;
    }
  }

  // ---------------------------------------------------------------- Reconhecimentos e homenagens
  & &__awards-section {
    margin-top: $space-16;
  }

  & &__section-title {
    margin: 0 0 $space-8;
    color: $color-heading-text;
    font-size: $font-size-heading-lg;
  }

  & &__awards-list {
    display: grid;
    gap: $space-8;
  }

  .award-card {
    padding: $space-6;
    background-color: $white;
    border: $border-subtle;
    border-top: 4px solid $color-highlight;
    border-radius: $radius-xl;
    box-shadow: $shadow-soft;

    @include respond-to(md) {
      padding: $space-8;
    }

    &__header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: $space-3;
      margin-bottom: $space-6;
    }

    &__year {
      display: inline-flex;
      align-items: center;
      padding: $space-1 $space-3;
      border-radius: $radius-pill;
      background-color: $color-dark-section;
      color: $gold-500;
      font-family: $font-display;
      font-size: $font-size-body-sm;
      font-weight: $weight-semibold;
      line-height: 1.2;
    }

    &__title {
      margin: 0;
      color: $color-heading-text;
      font-family: $font-display;
      font-size: $font-size-heading-md;
      line-height: 1.3;
    }

    // Duas imagens independentes: certificado/placa à esquerda, foto da ocasião à direita;
    // em telas pequenas, empilhadas verticalmente.
    &__media {
      display: grid;
      grid-template-columns: 1fr;
      gap: $space-4;
      margin-bottom: $space-6;

      @include respond-to(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: $space-6;
      }
    }

    &__slot {
      display: flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background-color: $surface;
      border-radius: $radius-lg;
    }

    &__img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    &__placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: $space-3;
      width: 100%;
      height: 100%;
      padding: $space-6;
      border: 1.5px dashed rgba($text, 0.25);
      border-radius: $radius-lg;
      color: $color-muted-text;
      font-size: $font-size-body-sm;
      text-align: center;

      svg {
        width: 36px;
        height: 36px;
        color: $gold-700;
        opacity: 0.75;
      }
    }

    &__caption {
      max-width: none;
      margin: 0;
      padding-left: $space-4;
      border-left: 3px solid $gold-500;
      color: $color-body-text;
      font-size: $font-size-body-md;
      line-height: 1.7;

      [lang='zh-Hans'] {
        color: $red-900;
        font-weight: $weight-medium;
      }
    }
  }

  // ---------------------------------------------------------------- Publicações
  & &__card {
    margin-top: $space-12;
    padding: $space-8 $space-6;
    border-radius: $radius-xl;

    @include respond-to(md) {
      padding: $space-10;
    }

    &--books {
      background-color: $white;
      border: $border-subtle;
      box-shadow: $shadow-soft;
    }
  }

  & &__card-title {
    margin: 0 0 $space-8;
    font-size: $font-size-heading-lg;
  }

  // Publicações
  & &__books {
    display: grid;
    gap: 0 $space-8;

    @include respond-to(lg) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  & &__book {
    display: flex;
    gap: $space-3;
    padding: $space-3 0;
    border-bottom: $border-subtle;

    &:first-child {
      padding-top: 0;
    }

    p {
      max-width: none;
      color: $color-muted-text;
      font-size: $font-size-body-md;
      line-height: 1.6;
    }
  }

  & &__book-icon {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-top: 2px;
    color: $gold-700;
  }

  & &__book-title {
    color: $color-heading-text;
    font-style: normal;
    font-weight: $weight-semibold;
  }

  & &__books-link {
    display: inline-flex;
    align-items: center;
    gap: $space-2;
    margin-top: $space-6;
    color: $red-900;
    font-weight: $weight-semibold;
    text-decoration: underline;
    text-decoration-color: $gold-600;
    text-underline-offset: 4px;
    transition: color $duration-normal $easing-brand;

    span {
      transition: transform $duration-normal $easing-brand;
    }

    &:hover {
      color: $red-950;

      span {
        transform: translateX(4px);
      }
    }

    @include focus-ring;

    @media (prefers-reduced-motion: reduce) {
      &,
      span {
        transition: none;
      }
    }
  }
}
</style>
