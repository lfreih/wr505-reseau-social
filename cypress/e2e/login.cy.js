describe('Authentification', () => {
  beforeEach(() => {
    cy.visit('/login')
  })

  it('affiche les éléments essentiels du formulaire', () => {
    cy.get('form').should('be.visible')    
    cy.get('input[type="email"]').should('exist')
    cy.get('input[type="password"]').should('exist')
    cy.get('button[type="submit"]').should('contain', 'Se connecter')
  })

  it('affiche une erreur si le serveur renvoie une 401', () => {
    // Utilise des jokers (**) pour attraper l'URL peu importe le domaine
    cy.intercept('POST', '**/login', {
      statusCode: 401,
      body: { message: 'Invalid credentials' }
    }).as('mockLoginError')

    cy.visit('/login')

    cy.get('button[type="submit"]').should('be.visible')
    cy.wait(500)

    cy.get('input[type="email"]').type('test@test.fr')
    cy.get('input[type="password"]').type('123456')
    
    // On clique
    cy.get('button[type="submit"]').click()

    // Si le wait échoue encore ici, regarde l'onglet "Network" (Réseau) 
    // dans l'inspecteur de la fenêtre Chrome de Cypress.
    cy.wait('@mockLoginError')

    cy.contains('Invalid credential').should('be.visible')
  })

  // --- TEST DE CONNEXION RÉELLE ---
  it('se connecte et accède au site', () => {
    // On intercepte la vraie requête pour pouvoir l'attendre (cy.wait)
    cy.intercept('POST', '**/api/login').as('LoginRequest')

    cy.visit('/login')

    cy.get('button[type="submit"]').should('be.visible')
    cy.wait(1000) // Petit délai de sécurité pour l'hydratation JS

    cy.get('input[type="email"]').type(Cypress.env('TEST_USER_EMAIL'))
    cy.get('input[type="password"]').type(Cypress.env('TEST_USER_PASSWORD'))

    cy.get('button[type="submit"]').click()

    // 5. Wait (normalement ici l'URL ne doit PLUS avoir de "?")
    cy.wait('@LoginRequest').its('response.statusCode').should('be.oneOf', [200, 201])

    // On vérifie le Toast de succès et la redirection
    cy.contains('Groupes').should('be.visible')
  })
})