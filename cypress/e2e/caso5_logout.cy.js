describe('Caso 5 - Cerrar sesión (Logout)', () => {
  // porque el test anterior ya invalidó la sesión del servidor al hacer logout.
  beforeEach(() => {
    cy.fixture('usuario').then((data) => {
      cy.visit('/login')
      cy.get('[data-qa="login-email"]').type(data.usuarioExistente.email)
      cy.get('[data-qa="login-password"]').type(data.usuarioExistente.password)
      cy.get('[data-qa="login-button"]').click()
      cy.url().should('eq', 'https://automationexercise.com/')
    })
  })

  it('5.1 - Debe cerrar sesión exitosamente y mostrar confirmación', () => {
    cy.get('a[href="/logout"]').should('be.visible')
    cy.get('.navbar-nav').should('contain', 'Logged in as')

    cy.get('a[href="/logout"]').click()

    cy.url().should('include', '/login')

    cy.get('.navbar-nav a[href="/login"]').should('be.visible')
    cy.get('.navbar-nav a[href="/login"]').should('contain.text', 'Signup / Login')

    cy.get('a[href="/logout"]').should('not.exist')

    cy.get('.login-form').should('be.visible')
    cy.get('[data-qa="login-email"]').should('be.visible')
  })

  it('5.2 - Después del logout no debe poder acceder a páginas protegidas', () => {
    cy.get('a[href="/logout"]').click()

    cy.url().should('include', '/login')

    
  })
})
