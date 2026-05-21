// NOTA: El email se genera con timestamp para ser único en cada corrida.
// Si quieres un email fijo, cambia "email" en cypress/fixtures/usuario.json.
describe('Caso 2 - Registro de nuevo usuario', () => {

  it('2.1 - Debe mostrar el formulario de registro y login en /login', () => {
    cy.visit('/login')
    cy.get('.login-form h2').should('contain', 'Login')
    cy.get('.signup-form h2').should('contain', 'New User Signup!')
    cy.get('[data-qa="signup-name"]').should('be.visible')
    cy.get('[data-qa="signup-email"]').should('be.visible')
    cy.get('[data-qa="signup-button"]').should('be.visible')
  })

  it('2.2 - Debe registrar un nuevo usuario exitosamente', () => {
    cy.fixture('usuario').then((data) => {
      const usuario = data.nuevoUsuario
      // Email único por timestamp para evitar duplicados en cada corrida
      const emailUnico = `testuser${Date.now()}@mailtest.com`

      // Paso 1: Ingresar nombre y email en el formulario de Signup
      cy.visit('/login')
      cy.get('[data-qa="signup-name"]').type(usuario.nombre)
      cy.get('[data-qa="signup-email"]').type(emailUnico)
      cy.get('[data-qa="signup-button"]').click()

      // Paso 2: Formulario de detalles de cuenta
      cy.url().should('include', '/signup')
      cy.get('h2.title').should('contain', 'Enter Account Information')

      // Título (Mr.)
      cy.get('#id_gender1').check()

      // Nombre y email (precargados, solo verificar)
      cy.get('[data-qa="name"]').should('have.value', usuario.nombre)
      cy.get('[data-qa="email"]').should('have.value', emailUnico)

      // Contraseña
      cy.get('[data-qa="password"]').type(usuario.password)

      // Fecha de nacimiento
      cy.get('[data-qa="days"]').select(usuario.dia)
      cy.get('[data-qa="months"]').select(usuario.mes)
      cy.get('[data-qa="years"]').select(usuario.anio)

      // Newsletter y ofertas
      cy.get('#newsletter').check()
      cy.get('#optin').check()

      // Datos de dirección
      cy.get('[data-qa="first_name"]').type(usuario.firstName)
      cy.get('[data-qa="last_name"]').type(usuario.lastName)
      cy.get('[data-qa="address"]').type(usuario.address)
      cy.get('[data-qa="country"]').select(usuario.country)
      cy.get('[data-qa="state"]').type(usuario.state)
      cy.get('[data-qa="city"]').type(usuario.city)
      cy.get('[data-qa="zipcode"]').type(usuario.zipcode)
      cy.get('[data-qa="mobile_number"]').type(usuario.mobile)

      // Paso 3: Crear cuenta
      cy.get('[data-qa="create-account"]').click()

      // Validar mensaje de cuenta creada exitosamente
      cy.url().should('include', '/account_created')
      cy.get('[data-qa="account-created"]').should('be.visible')
      cy.get('[data-qa="account-created"]').should('contain', 'Account Created!')

      // Continuar a la página de inicio
      cy.get('[data-qa="continue-button"]').click()
      cy.url().should('eq', 'https://automationexercise.com/')
      cy.get('a[href="/logout"]').should('be.visible')
    })
  })
})
