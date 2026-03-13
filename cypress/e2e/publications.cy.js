describe('Gestion des Publications', () => {
  
  beforeEach(() => {
    // Empêcher les erreurs de routage Nuxt de faire échouer le test
    Cypress.on('uncaught:exception', (err) => {
      if (err.message.includes('matched') || err.message.includes('left')) return false
    })

    // --- ON DÉCLARE TOUT AU DÉBUT ---
    // On utilise une RegExp pour attraper tout ce qui contient "publications"
    cy.intercept('POST', '**/login').as('loginReq')
    cy.intercept('GET', /\/publications/).as('getMessages') 
    cy.intercept('POST', /\/publications/).as('postMessage')

    cy.visit('/login')

    // Stabilisation habituelle
    cy.get('button[type="submit"]').should('be.visible')
    cy.wait(1000) 

    // Login
    cy.get('input[type="email"]').type(Cypress.env('TEST_USER_EMAIL'))
    cy.get('input[type="password"]').type(Cypress.env('TEST_USER_PASSWORD'))
    cy.get('button[type="submit"]').click()
    cy.wait('@loginReq')

    cy.visit('/channels/ws-j-aller')
    
    // On attend que les messages soient affichés
    cy.wait('@getMessages', { timeout: 15000 })
  })

  it('doit envoyer un nouveau message texte', () => {
    const messageContent = 'Salut tout le monde ! ' + Date.now()

    // On utilise le placeholder pour trouver l'input
    cy.get('input[placeholder="Écrire un message..."]')
      .should('be.visible')
      .type(messageContent)

    cy.get('button[aria-label="Envoyer le message"]')
      .should('not.be.disabled')
      .click()

    cy.wait('@postMessage')
    
    // On vérifie que le message est apparu dans la liste
    cy.contains(messageContent).should('be.visible')
  })

  it('doit pouvoir ouvrir les paramètres d\'un de ses propres messages', () => {
    // On s'assure qu'au moins un bouton de paramètres est présent
    // S'il n'y en a pas, c'est peut-être qu'aucun message n'appartient à l'utilisateur de test
    cy.get('button[aria-label="Voir les paramètres du message"]', { timeout: 10000 })
      .should('exist')
      .first()
      .click({ force: true }) // force car opacité 0 au survol

    // Vérification de l'apparition du menu
    cy.get('button[aria-label="Modifier le message"]').should('be.visible')
    cy.get('button[aria-label="Supprimer le message"]').should('be.visible')
  })
})