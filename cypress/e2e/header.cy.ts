describe('AppHeader — navegação mobile (slideover)', () => {
  beforeEach(() => {
    cy.viewport(375, 812)
    cy.visit('/')
    cy.get('[data-cy="site-header"]').should('have.attr', 'data-hydrated', 'true')
  })

  it('renderiza um header fixo com HTML semântico e o botão de menu', () => {
    cy.get('header[data-cy="site-header"]').should('exist')
    cy.get('header[data-cy="site-header"]').should('have.css', 'position', 'fixed')
    cy.get('header[data-cy="site-header"]')
      .find('nav[data-cy="site-navigation"]')
      .should('exist')
    cy.get('[data-cy="nav-toggle"]').should('be.visible')
  })

  it('mantém o menu fechado por padrão', () => {
    cy.get('[data-cy="nav-toggle"]').should('have.attr', 'aria-expanded', 'false')
    cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'false')
  })

  it('abre o slideover ao clicar no ícone hamburger', () => {
    cy.get('[data-cy="nav-toggle"]').click()
    cy.get('[data-cy="nav-toggle"]').should('have.attr', 'aria-expanded', 'true')
    cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'true')
    cy.get('[data-cy="nav-backdrop"]').should('be.visible')
  })

  it('fecha o slideover ao clicar no botão de fechar', () => {
    cy.get('[data-cy="nav-toggle"]').click()
    cy.get('[data-cy="nav-close"]').click()
    cy.get('[data-cy="nav-toggle"]').should('have.attr', 'aria-expanded', 'false')
    cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'false')
  })

  it('fecha o slideover ao clicar no backdrop', () => {
    cy.get('[data-cy="nav-toggle"]').click()
    cy.get('[data-cy="nav-backdrop"]').click({ force: true })
    cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'false')
  })

  it('fecha o slideover ao pressionar Escape', () => {
    cy.get('[data-cy="nav-toggle"]').click()
    cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'true')
    cy.get('body').type('{esc}')
    cy.get('[data-cy="site-navigation"]').should('have.attr', 'data-open', 'false')
  })

  it('lista os itens do menu na ordem correta e aponta para as rotas corretas', () => {
    const expected: Array<[string, string]> = [
      ['Início', '/'],
      ['Treinamento In Company', '/conexao-empresarial-estrategica/treinamento-executivos'],
      ['Consultoria', '/conexao-empresarial-estrategica/consultoria'],
      ['Livros', '/livros-e-publicacoes'],
      ['Intercâmbio Cultural', '/intercambio-cultural'],
      ['Sobre', '/sobre-a-china-brasil'],
      ['Contato', '/contato'],
    ]

    cy.get('[data-cy="nav-toggle"]').click()
    cy.get('[data-cy="site-navigation"] > ul > li').should('have.length', expected.length)

    expected.forEach(([label, href], index) => {
      cy.get('[data-cy="site-navigation"] > ul > li')
        .eq(index)
        .find('[data-cy="nav-link"]')
        .should('have.text', label)
        .and('have.attr', 'href', href)
    })
  })
})
