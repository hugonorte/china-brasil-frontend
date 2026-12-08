describe('Consistência institucional — obras publicadas, dados e redação das páginas', () => {
  beforeEach(() => {
    cy.viewport(1280, 900)
  })

  it('mantém consistência de "Mais de 20 obras publicadas" e dados institucionais na página Sobre', () => {
    cy.visit('/sobre-a-china-brasil')

    cy.contains('h2', 'Uma ponte viva entre o Brasil e a China').should('be.visible')
    cy.get('.metrics-banner').should('contain.text', '2004')
    cy.get('.metrics-banner').should('contain.text', '20+')
    cy.get('.metrics-banner').should('contain.text', 'Mais de 20 obras publicadas')

    cy.get('body').should('not.contain.text', '14 livros')
    cy.get('body').should('not.contain.text', 'Livros didáticos próprios')
    cy.get('body').should('not.contain.text', 'In Companyy')
    cy.get('body').should('not.contain.text', 'Facilitamos os seus negócios com a China')
    cy.get('body').should('not.contain.text', 'Comece hoje a sua ponte com a China')

    cy.contains('h2', 'Nossas áreas de atuação').should('be.visible')
    cy.contains(
      'Conectamos o Brasil e a China por meio da educação, da cultura e da cooperação empresarial.',
    ).should('be.visible')

    const expectedAreas = [
      'Ensino de idiomas',
      'Materiais didáticos',
      'Consultoria Brasil–China',
      'Intercâmbio Cultural',
    ]
    cy.get('.featured-services__title').should('have.length', expectedAreas.length)
    expectedAreas.forEach((area, index) => {
      cy.get('.featured-services__title').eq(index).should('have.text', area)
    })

    // Outros serviços sem repetição das aulas de idiomas
    cy.get('.services-grid__item').should('have.length', 2)
    cy.get('.services-grid').should('contain.text', 'Tradução e interpretação')
    cy.get('.services-grid').should('contain.text', 'Produção e impressão de livros na China')
    cy.get('.services-grid').should('not.contain.text', 'Aulas de mandarim')

    cy.contains('h2', 'Construa sua ponte entre o Brasil e a China.').should('be.visible')
  })

  it('mantém redação e indicadores consistentes em Treinamento In Company', () => {
    cy.visit('/conexao-empresarial-estrategica/treinamento-executivos')

    cy.contains('Treinamento In Company para Executivos').should('be.visible')
    cy.get('.page-section--intro .page-section__lead')
      .should('contain.text', 'mandarim')
      .and('contain.text', 'português do Brasil')
      .and('contain.text', 'treinamento intercultural voltado ao ambiente empresarial')

    cy.get('.metrics-banner').should('contain.text', '20+')
    cy.get('.metrics-banner').should('contain.text', 'Mais de 20 obras publicadas')

    cy.contains('h2', 'Empresas e instituições que fazem parte da nossa trajetória').should('be.visible')
    cy.get('body').should('not.contain.text', 'Quem confia no nosso trabalho')
  })

  it('preserva a seção histórica de 2017 na página Consultoria', () => {
    cy.visit('/conexao-empresarial-estrategica/consultoria')

    cy.contains('h2', 'Assessoria e Intercâmbio China–Brasil').should('be.visible')
    cy.get('.experience__image')
      .should('be.visible')
      .and('have.attr', 'src', '/img/consultoria/meeting01.avif')
    cy.get('.experience__caption').should('contain.text', 'Novembro de 2017 | Xangai, China')
  })

  it('mantém a página Intercâmbio Cultural como "Página em construção" sem projetos fictícios', () => {
    cy.visit('/intercambio-cultural')

    cy.get('[data-cy="intercambio-construcao"]')
      .should('be.visible')
      .and('contain.text', 'Página em construção')
  })

  it('confere consistência do número de obras publicadas na Home e em Formação de Professores', () => {
    cy.visit('/')
    cy.get('[data-cy="sobre"]').should('contain.text', '20 obras publicadas')

    cy.visit('/curso-formacao-professores')
    cy.get('body').should('contain.text', 'mais de 20 obras publicadas')
  })
})
