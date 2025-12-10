class LoginPage {
  // Elementos da página de login
  elements = {
    usernameInput: () => cy.get('#user-name'),
    passwordInput: () => cy.get('#password'),
    loginButton: () => cy.get('#login-button'),
    errorMessage: () => cy.get('[data-test="error"]'),
    loginContainer: () => cy.get('.login_container'),
    botImage: () => cy.get('.bot_column'),
    credentialsSection: () => cy.get('#login_credentials'),
    passwordSection: () => cy.get('.login_password')
  }

  // Ações
  visit() {
    cy.visit('/');
    return this;
  }

  typeUsername(username) {
    this.elements.usernameInput().clear().type(username);
    return this;
  }

  typePassword(password) {
    this.elements.passwordInput().clear().type(password);
    return this;
  }

  clickLogin() {
    this.elements.loginButton().click();
    return this;
  }

  login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    this.clickLogin();
    return this;
  }

  clearForm() {
    this.elements.usernameInput().clear();
    this.elements.passwordInput().clear();
    return this;
  }

  // Validações
  shouldShowError(message) {
    this.elements.errorMessage()
      .should('be.visible')
      .and('contain', message);
    return this;
  }

  shouldBeOnLoginPage() {
    cy.url().should('include', '/');
    this.elements.loginContainer().should('be.visible');
    return this;
  }

  shouldShowCredentialsInfo() {
    this.elements.credentialsSection().should('be.visible');
    this.elements.passwordSection().should('be.visible');
    return this;
  }
}

export default new LoginPage();