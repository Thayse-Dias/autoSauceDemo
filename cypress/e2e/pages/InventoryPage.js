class InventoryPage {
  // Elementos da página após login
  elements = {
    appLogo: () => cy.get('.app_logo'),
    title: () => cy.get('.title'),
    inventoryContainer: () => cy.get('#inventory_container'),
    menuButton: () => cy.get('#react-burger-menu-btn'),
    logoutLink: () => cy.get('#logout_sidebar_link'),
    shoppingCart: () => cy.get('.shopping_cart_link'),
    inventoryList: () => cy.get('.inventory_list'),
    inventoryItem: () => cy.get('.inventory_item'),
    sortDropdown: () => cy.get('.product_sort_container')
  }

  // Ações
  openMenu() {
    this.elements.menuButton().click();
    return this;
  }

  clickLogout() {
    this.openMenu();
    this.elements.logoutLink().click();
    return this;
  }

  addToCart(itemName) {
    cy.contains('.inventory_item', itemName)
      .find('button')
      .click();
    return this;
  }

  goToCart() {
    this.elements.shoppingCart().click();
    return this;
  }

  // Validações
  shouldBeOnInventoryPage() {
    cy.url().should('include', '/inventory.html');
    this.elements.title().should('contain', 'Products');
    this.elements.inventoryContainer().should('be.visible');
    return this;
  }

  shouldShowItems(count) {
    this.elements.inventoryItem().should('have.length', count);
    return this;
  }

  shouldHaveCartBadge(count) {
    this.elements.shoppingCart()
      .find('.shopping_cart_badge')
      .should('contain', count);
    return this;
  }
}

export default new InventoryPage();