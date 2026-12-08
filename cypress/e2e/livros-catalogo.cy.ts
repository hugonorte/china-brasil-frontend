describe('Livros e Publicações — fundo branco, fidelidade de imagens, coleções e responsividade', () => {
  it('organiza os livros em coleções, exibe preços confirmados e não mostra selos de PROMOÇÃO', () => {
    cy.viewport(1280, 900)
    cy.visit('/livros-e-publicacoes')

    const expectedCollections = [
      'Mandarim para Brasileiros — Curso e Complementos',
      'Kits de Mandarim e Coleção Infantil',
      'Mandarim para Negócios e Viagem',
      'Português do Brasil para Chineses',
    ]

    cy.get('.collection__title').should('have.length', expectedCollections.length)
    expectedCollections.forEach((title, index) => {
      cy.get('.collection__title').eq(index).should('have.text', title)
    })

    // Sem selos de promoção artificial
    cy.get('[data-cy="catalogo-livros"]').should('not.contain.text', 'PROMOÇÃO')
    cy.get('[data-cy="catalogo-livros"]').should('not.contain.text', 'Promoção')

    // Vol. 1 (R$ 155,00) e Livro de Exercícios Vol. 1 (R$ 90,00) lado a lado como produtos independentes
    cy.get('.collection')
      .first()
      .find('[data-cy="card-livro"]')
      .eq(0)
      .should('contain.text', 'Chinês para Brasileiros Vol. 1')
      .find('[data-cy="card-livro-preco"]')
      .should('have.text', 'R$ 155,00')

    cy.get('.collection')
      .first()
      .find('[data-cy="card-livro"]')
      .eq(1)
      .should('contain.text', 'Livro de Exercícios')
      .find('[data-cy="card-livro-preco"]')
      .should('have.text', 'R$ 90,00')
  })

  it('usa fundo branco uniforme e preserva proporções originais sem corte ou distorção 3D', () => {
    cy.viewport(1280, 900)
    cy.visit('/livros-e-publicacoes')

    cy.get('.card-livro__stage').each(($stage) => {
      expect(getComputedStyle($stage[0]!).backgroundColor).to.equal('rgb(255, 255, 255)')
      expect(getComputedStyle($stage[0]!).backgroundImage).to.equal('none')
    })

    cy.get('.card-livro__cover').each(($img) => {
      expect($img.attr('src')).to.match(/^https:\/\/images\.tcdn\.com\.br\/img\/img_prod\/455614\//)
      expect(getComputedStyle($img[0]!).objectFit).to.equal('contain')
      expect(getComputedStyle($img[0]!).transform).to.equal('none')
    })
  })

  it('permite expandir e recolher descrições longas mantendo legibilidade', () => {
    cy.viewport(1280, 900)
    cy.visit('/livros-e-publicacoes')

    cy.get('.card-livro__toggle').first().as('toggleBtn')
    cy.get('@toggleBtn')
      .should('have.attr', 'aria-expanded', 'false')
      .and('contain.text', 'Ler descrição completa')
      .click()

    cy.get('@toggleBtn')
      .should('have.attr', 'aria-expanded', 'true')
      .and('contain.text', 'Mostrar menos')
      .click()

    cy.get('@toggleBtn').should('have.attr', 'aria-expanded', 'false')
  })

  it('mantém alinhamento sem overflow horizontal em mobile, tablet e desktop', () => {
    const viewports: Array<[number, number]> = [
      [375, 812],
      [768, 1024],
      [1280, 900],
    ]

    viewports.forEach(([width, height]) => {
      cy.viewport(width, height)
      cy.visit('/livros-e-publicacoes')

      cy.window().then((win) => {
        expect(win.document.documentElement.scrollWidth).to.be.at.most(win.innerWidth)
      })

      cy.get('[data-cy="card-livro"]').should('have.length', 13)
    })
  })
})
