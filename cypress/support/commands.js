// Login rápido
Cypress.Commands.add('login', (username = 'standard_user', password = 'secret_sauce') => {
  cy.session([username, password], () => {
    cy.visit('/');
    cy.get('#user-name').type(username);
    cy.get('#password').type(password);
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });
});

// Logout
Cypress.Commands.add('logout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('#logout_sidebar_link').click();
  cy.url().should('eq', `${Cypress.config().baseUrl}/`);
});

// Verificar autenticação
Cypress.Commands.add('isAuthenticated', () => {
  cy.url().then((url) => {
    return !url.includes('/') || url.includes('/inventory');
  });
});

// Testar performance de login
Cypress.Commands.add('measureLoginPerformance', (username, password) => {
  const startTime = Date.now();
  
  cy.get('#user-name').type(username);
  cy.get('#password').type(password);
  cy.get('#login-button').click();
  
  cy.url().should('include', '/inventory.html').then(() => {
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    cy.log(`Tempo de login: ${duration}ms`);
    
    // Fail se for muito lento (mais de 3 segundos)
    if (duration > 3000) {
      throw new Error(`Login muito lento: ${duration}ms`);
    }
  });
});