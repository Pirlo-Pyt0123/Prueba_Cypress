describe('Caso 3 - Compra de ropa de mujer (Women)', () => {
  beforeEach(() => {
    cy.fixture('usuario').then((data) => {
      cy.login(data.usuarioExistente.email, data.usuarioExistente.password)
    })
  })

  it('3.1 - Debe completar la compra de una prenda de mujer exitosamente', () => {
    cy.fixture('usuario').then((data) => {

      // Navegar a categoría Women → Tops
      cy.visit('/category_products/2')
      cy.get('.features_items').should('be.visible')
      cy.get('.product-image-wrapper').should('have.length.greaterThan', 0)

      // Seleccionar el primer producto → click en "View Product" (no en "Add to cart")
      cy.get('.choose a').first().click()

      // Validar página de detalle del producto
      cy.get('.product-information h2').should('be.visible')
      cy.get('.product-information span span').should('be.visible')

      // Agregar al carrito
      cy.get('button.cart').click()

      // Modal de confirmación "Added!"
      cy.get('.modal-title').should('contain', 'Added!')
      cy.get('#cartModal .modal-body').should('be.visible')

      // Ir al carrito
      cy.get('#cartModal a[href="/view_cart"]').click()

      // Validar carrito con al menos un producto
      cy.url().should('include', '/view_cart')
      cy.get('#cart_info_table tbody tr').should('have.length.greaterThan', 0)
      cy.get('.cart_price').first().should('be.visible')

      // Proceder al checkout
      cy.contains('a', 'Proceed To Checkout').click()

      // Validar página de checkout con dirección y resumen
      cy.url().should('include', '/checkout')
      cy.get('#address_delivery').should('be.visible')
      cy.get('#cart_info').should('be.visible')

      // Agregar comentario al pedido
      cy.get('textarea.form-control').type('Pedido de prueba automatizado - Ropa mujer')

      // Ir a la página de pago
      cy.contains('a', 'Place Order').click()

      // Validar página de pago
      cy.url().should('include', '/payment')
      cy.get('[data-qa="name-on-card"]').should('be.visible')

      // Ingresar datos de la tarjeta de crédito
      cy.pagarConTarjeta(data.tarjeta)

      // Validar compra exitosa
      cy.url().should('include', '/payment_done')
      cy.get('[data-qa="order-placed"]').should('be.visible')
      cy.get('[data-qa="order-placed"]').should('contain', 'Order Placed!')
    })
  })
})
