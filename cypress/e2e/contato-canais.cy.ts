const WHATSAPP_URL = 'https://wa.me/5521988973630'
const WHATSAPP_PHONE = '(21) 98897-3630'
const CONTACT_EMAIL = 'contato@chinabrasil.com'

describe('Canais de contato, formulário, entrega por assunto e links de compra', () => {
  it('exibe WhatsApp e e-mail institucional corretos no cabeçalho, rodapé e página de contato', () => {
    cy.viewport(1280, 900)
    cy.visit('/contato')

    // Cabeçalho
    cy.get('[data-cy="header-whatsapp"]')
      .should('have.attr', 'href', WHATSAPP_URL)
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'rel', 'noopener noreferrer')
      .and('contain.text', `+55 ${WHATSAPP_PHONE}`)

    // Rodapé
    cy.get('[data-cy="footer-whatsapp"]')
      .should('have.attr', 'href', WHATSAPP_URL)
      .and('contain.text', WHATSAPP_PHONE)
    cy.get('[data-cy="footer-email"]')
      .should('have.attr', 'href', `mailto:${CONTACT_EMAIL}`)
      .and('contain.text', CONTACT_EMAIL)

    // Destaque na página de contato
    cy.get('[data-cy="contact-email-link"]')
      .should('be.visible')
      .and('have.attr', 'href', `mailto:${CONTACT_EMAIL}`)
      .and('contain.text', CONTACT_EMAIL)

    cy.get('.contact__whatsapp-button')
      .should('be.visible')
      .and('have.attr', 'href', WHATSAPP_URL)
      .and('contain.text', WHATSAPP_PHONE)
  })

  it('inclui Intercâmbio Cultural e áreas de atuação no campo Assunto e pré-seleciona via query string', () => {
    cy.viewport(1280, 900)
    cy.visit('/contato?assunto=intercambio')

    cy.get('[data-cy="contact-subject"]').should('have.value', 'intercambio')
    cy.get('[data-cy="contact-subject"] option[value="intercambio"]').should(
      'have.text',
      'Intercâmbio Cultural',
    )
    cy.get('[data-cy="contact-subject"] option[value="incompany-executivos-brasileiros"]').should('exist')
    cy.get('[data-cy="contact-subject"] option[value="incompany-executivos-chineses"]').should('exist')
    cy.get('[data-cy="contact-subject"] option[value="consultoria-abertura-empresas"]').should('exist')
    cy.get('[data-cy="contact-subject"] option[value="livros-duvidas"]').should('exist')
  })

  it('valida campos obrigatórios e mantém Empresa como opcional para pessoas físicas', () => {
    cy.viewport(1280, 900)
    cy.visit('/contato')

    cy.get('label[for="contact-company"]').should('contain.text', '(opcional)')
    cy.get('.contact-form__submit').click()

    cy.get('#contact-subject-error').should('contain.text', 'Selecione o assunto.')
    cy.get('#contact-name-error').should('contain.text', 'Informe seu nome.')
    cy.get('#contact-email-error').should('contain.text', 'Informe seu e-mail.')
    cy.get('#contact-message-error').should('contain.text', 'Escreva sua mensagem.')
    cy.get('#contact-company-error').should('be.empty')
  })

  it('envia o formulário sem Empresa, roteia pela chave do assunto e exibe confirmação de sucesso', () => {
    cy.viewport(1280, 900)
    cy.clock()
    cy.intercept('POST', '**/api/contato.php', {
      statusCode: 200,
      body: { ok: true },
    }).as('sendContact')

    cy.visit('/contato')
    cy.tick(3500)

    cy.get('[data-cy="contact-subject"]').select('intercambio')
    cy.get('#contact-name').type('Maria Silva')
    cy.get('#contact-email').type('maria.silva@example.com')
    cy.get('#contact-message').type('Gostaria de informações sobre projetos de intercâmbio cultural.')
    cy.get('.contact-form__submit').click()

    cy.wait('@sendContact').then(({ request }) => {
      expect(request.body.subject).to.equal('intercambio')
      expect(request.body.name).to.equal('Maria Silva')
      expect(request.body.email).to.equal('maria.silva@example.com')
      expect(request.body.website).to.equal('')
    })

    cy.get('.contact-form__status--success')
      .should('be.visible')
      .and('contain.text', 'Mensagem enviada com sucesso. Em breve entraremos em contato.')
  })

  it('exibe mensagem de erro quando o servidor falha (500) ou devolve erros de validação (422)', () => {
    cy.viewport(1280, 900)
    cy.clock()

    cy.intercept('POST', '**/api/contato.php', {
      statusCode: 500,
      body: { error: 'Erro interno' },
    }).as('sendError500')

    cy.visit('/contato')
    cy.tick(3500)

    cy.get('[data-cy="contact-subject"]').select('consultoria-networking')
    cy.get('#contact-name').type('João Souza')
    cy.get('#contact-email').type('joao.souza@example.com')
    cy.get('#contact-message').type('Preciso de informações sobre consultoria para parceria na China.')
    cy.get('.contact-form__submit').click()

    cy.wait('@sendError500')
    cy.get('.contact-form__status--error')
      .should('be.visible')
      .and('contain.text', 'Não foi possível enviar sua mensagem. Tente novamente em instantes.')

    cy.intercept('POST', '**/api/contato.php', {
      statusCode: 422,
      body: { errors: { email: 'E-mail rejeitado pelo servidor.' } },
    }).as('sendError422')

    cy.get('.contact-form__submit').click()
    cy.wait('@sendError422')
    cy.get('#contact-email-error').should('contain.text', 'E-mail rejeitado pelo servidor.')
    cy.get('.contact-form__status--error').should('be.visible')
  })

  it('confere todos os links de compra na página de Livros e Publicações', () => {
    cy.viewport(1280, 900)
    cy.visit('/livros-e-publicacoes')

    cy.get('[data-cy="card-livro-cta"]').should('have.length.at.least', 13)
    cy.get('[data-cy="card-livro-cta"]').each(($cta) => {
      cy.wrap($cta)
        .should('have.attr', 'target', '_blank')
        .and('have.attr', 'rel', 'noopener')
        .and('contain.text', 'Comprar')
        .invoke('attr', 'href')
        .should('match', /^https:\/\/livraria\.chinabrasil\.com\//)
    })

    cy.get('.cta-section__button')
      .should('have.attr', 'href', 'https://chinasil.commercesuite.com.br')
      .and('have.attr', 'target', '_blank')
  })
})
