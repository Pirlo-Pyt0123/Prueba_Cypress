describe('Caso 1 - Validar página principal de Automation Exercise', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('1.1 - El título de la página debe ser correcto', () => {
    cy.title().should('eq', 'Automation Exercise')
  })

  it('1.2 - El slider/banner principal debe ser visible', () => {
    cy.get('#slider').should('be.visible')
    cy.get('#slider .item').should('have.length.greaterThan', 0)
  })

  it('1.3 - La sección de productos destacados debe mostrar productos', () => {
    cy.get('.features_items').should('be.visible')
    cy.get('.features_items .product-image-wrapper').should('have.length.greaterThan', 0)
    cy.get('.features_items .productinfo p').first().should('not.be.empty')
  })

  it('1.4 - Cada producto destacado debe mostrar nombre y precio', () => {
    cy.get('.features_items .product-image-wrapper').first().within(() => {
      cy.get('.productinfo p').should('be.visible')
      cy.get('.productinfo h2').should('be.visible')
    })
  })

  it('1.5 - El footer debe ser visible y contener sección de suscripción', () => {
    cy.get('#footer').should('be.visible')
    cy.get('#footer .single-widget h2').should('contain', 'Subscription')
    cy.get('#susbscribe_email').should('be.visible')
    cy.get('#subscribe').should('be.visible')
  })

})
