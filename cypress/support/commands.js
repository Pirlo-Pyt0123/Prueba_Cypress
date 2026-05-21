// Login con sesión cacheada para no repetir login en cada test
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login')
    cy.get('[data-qa="login-email"]').clear().type(email)
    cy.get('[data-qa="login-password"]').clear().type(password)
    cy.get('[data-qa="login-button"]').click()
    cy.url().should('eq', 'https://automationexercise.com/')
    cy.get('a[href="/logout"]').should('be.visible')
  })
})

// Completar el pago en la página /payment
Cypress.Commands.add('pagarConTarjeta', (tarjeta) => {
  cy.get('[data-qa="name-on-card"]').type(tarjeta.nombre)
  cy.get('[data-qa="card-number"]').type(tarjeta.numero)
  cy.get('[data-qa="cvc"]').type(tarjeta.cvc)
  cy.get('[data-qa="expiry-month"]').type(tarjeta.mes)
  cy.get('[data-qa="expiry-year"]').type(tarjeta.anio)
  cy.get('[data-qa="pay-button"]').click()
})
