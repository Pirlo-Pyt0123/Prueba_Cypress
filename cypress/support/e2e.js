import './commands'

// automationexercise.com tiene errores de JS en sus scripts de ads/tracking.
// Ignoramos excepciones no capturadas que vienen de la app (no de nuestros tests).
Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})
