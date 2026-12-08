const EXPECTED_NAV: Array<[string, string]> = [
  ['Início', '/'],
  ['Treinamento In Company', '/conexao-empresarial-estrategica/treinamento-executivos'],
  ['Consultoria', '/conexao-empresarial-estrategica/consultoria'],
  ['Livros', '/livros-e-publicacoes'],
  ['Intercâmbio Cultural', '/intercambio-cultural'],
  ['Sobre', '/sobre-a-china-brasil'],
  ['Contato', '/contato'],
]

const LEGAL_LINKS: Array<[string, string]> = [
  ['Política de Privacidade', '/politica-de-privacidade'],
  ['Termos de Uso', '/termos-de-uso'],
]

describe('Navegação geral — menu superior, rodapé, mobile e links entre páginas', () => {
  it('exibe os 7 itens definitivos no menu desktop com fonte ampliada (>= 18px) e sem quebra de linha', () => {
    cy.viewport(1280, 800)
    cy.visit('/')
    cy.get('[data-cy="site-header"]').should('have.attr', 'data-hydrated', 'true')

    cy.get('[data-cy="desktop-nav"]').should('be.visible')
    cy.get('[data-cy="nav-toggle"]').should('not.be.visible')
    cy.get('[data-cy="desktop-nav-link"]').should('have.length', EXPECTED_NAV.length)

    EXPECTED_NAV.forEach(([label, href], index) => {
      cy.get('[data-cy="desktop-nav-link"]')
        .eq(index)
        .should('have.text', label)
        .and('have.attr', 'href', href)
        .and(($el) => {
          const fontSize = parseFloat(getComputedStyle($el[0]!).fontSize)
          expect(fontSize).to.be.at.least(17.5)
          expect(getComputedStyle($el[0]!).whiteSpace).to.equal('nowrap')
        })
    })
  })

  it('mantém o menu hamburger em telas mobile e tablet (< lg) com a mesma nomenclatura e ordem', () => {
    const viewports: Array<[number, number]> = [
      [375, 812],
      [768, 1024],
    ]

    viewports.forEach(([width, height]) => {
      cy.viewport(width, height)
      cy.visit('/')
      cy.get('[data-cy="site-header"]').should('have.attr', 'data-hydrated', 'true')

      cy.get('[data-cy="desktop-nav"]').should('not.be.visible')
      cy.get('[data-cy="nav-toggle"]').should('be.visible').click()
      cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'true')

      cy.get('[data-cy="site-navigation"] [data-cy="nav-link"]').should('have.length', EXPECTED_NAV.length)
      EXPECTED_NAV.forEach(([label, href], index) => {
        cy.get('[data-cy="site-navigation"] [data-cy="nav-link"]')
          .eq(index)
          .should('have.text', label)
          .and('have.attr', 'href', href)
      })

      cy.get('[data-cy="nav-close"]').click()
      cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'false')
    })
  })

  it('replica exatamente a mesma nomenclatura e ordem no rodapé, além dos links legais', () => {
    cy.viewport(1280, 900)
    cy.visit('/')

    cy.get('[data-cy="footer-nav-link"]').should('have.length', EXPECTED_NAV.length)
    EXPECTED_NAV.forEach(([label, href], index) => {
      cy.get('[data-cy="footer-nav-link"]')
        .eq(index)
        .should('contain.text', label)
        .and('have.attr', 'href', href)
    })

    cy.get('[data-cy="footer-legal-link"]').should('have.length', LEGAL_LINKS.length)
    LEGAL_LINKS.forEach(([label, href], index) => {
      cy.get('[data-cy="footer-legal-link"]')
        .eq(index)
        .should('contain.text', label)
        .and('have.attr', 'href', href)
    })
  })

  it('navega por todas as páginas principais mantendo menu e rodapé consistentes', () => {
    cy.viewport(1280, 900)

    EXPECTED_NAV.forEach(([, route]) => {
      cy.visit(route)
      cy.get('[data-cy="site-header"]').should('be.visible')
      cy.get('[data-cy="desktop-nav-link"]').should('have.length', EXPECTED_NAV.length)
      cy.get('[data-cy="footer-nav-link"]').should('have.length', EXPECTED_NAV.length)
    })
  })

  it('valida links internos entre páginas (Home, Sobre e Intercâmbio Cultural)', () => {
    cy.viewport(1280, 900)

    cy.visit('/')
    cy.get('[data-cy="livros-cta"]').should('have.attr', 'href', '/livros-e-publicacoes')
    cy.get('[data-cy="sobre-cta"]').should('have.attr', 'href', '/sobre-a-china-brasil')

    cy.visit('/sobre-a-china-brasil')
    cy.get('.featured-services__link').should('have.length', 4)
    cy.get('.featured-services__link')
      .eq(0)
      .should('have.attr', 'href', '/conexao-empresarial-estrategica/treinamento-executivos')
    cy.get('.featured-services__link').eq(1).should('have.attr', 'href', '/livros-e-publicacoes')
    cy.get('.featured-services__link')
      .eq(2)
      .should('have.attr', 'href', '/conexao-empresarial-estrategica/consultoria')
    cy.get('.featured-services__link').eq(3).should('have.attr', 'href', '/intercambio-cultural')

    cy.visit('/intercambio-cultural')
    cy.get('.status-card__cta').should('have.attr', 'href', '/contato?assunto=intercambio')
  })
})
