describe('Caso 4 - Compra de ropa de niños (Kids)', () => {
  beforeEach(() => {
    cy.fixture('usuario').then((data) => {
      cy.login(data.usuarioExistente.email, data.usuarioExistente.password)
    })
  })

  it('4.1 - Debe completar la compra de una prenda de niños exitosamente', () => {
    cy.fixture('usuario').then((data) => {

      // Navegar a categoría Kids → Tops & Shirts
      cy.visit('/category_products/4')
      cy.get('.features_items').should('be.visible')
      cy.get('.product-image-wrapper').should('have.length.greaterThan', 0)

      // Seleccionar el primer producto → click en "View Product" (no en "Add to cart")
      cy.get('.choose a').first().click()

      // Validar página de detalle
      cy.get('.product-information h2').should('be.visible')
      cy.get('.product-information span span').should('be.visible')

      // Validar cantidad por defecto
      cy.get('#quantity').should('have.value', '1')

      // Agregar al carrito
      cy.get('button.cart').click()

      // Modal "Added!"
      cy.get('.modal-title').should('contain', 'Added!')
      cy.get('#cartModal .modal-body').should('be.visible')

      // Ir al carrito
      cy.get('#cartModal a[href="/view_cart"]').click()

      // Validar carrito
      cy.url().should('include', '/view_cart')
      cy.get('#cart_info_table tbody tr').should('have.length.greaterThan', 0)
      cy.get('.cart_total_price').first().should('be.visible')

      // Proceder al checkout
      cy.contains('a', 'Proceed To Checkout').click()

      // Validar checkout
      cy.url().should('include', '/checkout')
      cy.get('#address_delivery').should('be.visible')
      cy.get('#cart_info').should('be.visible')

      // Comentario
      cy.get('textarea.form-control').type('Pedido de prueba automatizado - Ropa niños')

      // Ir al pago
      cy.contains('a', 'Place Order').click()

      // Validar página de pago y pagar
      cy.url().should('include', '/payment')
      cy.get('[data-qa="name-on-card"]').should('be.visible')
      cy.pagarConTarjeta(data.tarjeta)

      // Validar confirmación de orden exitosa
      cy.url().should('include', '/payment_done')
      cy.get('[data-qa="order-placed"]').should('be.visible')
      cy.get('[data-qa="order-placed"]').should('contain', 'Order Placed!')
    })
  })
})
