describe('Testes de Segurança e Sessão', () => {
  
  beforeEach(() => {
    // Adiciona step no Allure
    cy.allure()
      .epic('Testes de Segurança')
      .feature('Gerenciamento de Sessão')
      .story('Limpeza de dados antes de cada teste');
    
    cy.allure().step('Limpar cookies e localStorage');
    cy.clearCookies();
    cy.clearLocalStorage();
    
    cy.allure().step('Visitar página inicial');
    cy.visit('/');
  });

  // CT01: Teste de expiração de sessão (simulado)
  it('CT01 - Deve invalidar sessão após limpeza de storage', { 
    allure: true,
    description: 'Testa se a sessão é invalidada após limpar armazenamento local'
  }, () => {
    
    cy.allure().step('Realizar login com usuário padrão');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    
    cy.allure().step('Verificar redirecionamento para inventário');
    cy.url().should('include', '/inventory.html');
    
    cy.allure().step('Simular expiração de sessão limpando storage');
    cy.clearLocalStorage();
    cy.clearCookies();
    
    cy.allure().step('Recarregar página');
    cy.reload();
    
    cy.allure().step('Verificar redirecionamento para login');
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.get('#login-button').should('be.visible');
    
    // Tag para categorização no Allure
    cy.allure().tag('sessao');
    cy.allure().tag('expiração');
    cy.allure().severity('critical');
  });

  // CT02: Manutenção de sessão ativa
  it('CT02 - Deve manter sessão ativa durante navegação', { 
    allure: true,
    description: 'Valida que a sessão permanece ativa durante navegação entre páginas'
  }, () => {
    
    cy.allure().step('Realizar login');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    
    cy.allure().step('Adicionar produto ao carrinho');
    cy.get('.inventory_item:first-child .btn_inventory').click();
    
    cy.allure().step('Navegar para o carrinho');
    cy.get('.shopping_cart_link').click();
    
    cy.allure().step('Verificar página do carrinho');
    cy.url().should('include', '/cart.html');
    cy.get('.cart_list').should('be.visible');
    
    cy.allure().step('Voltar para lista de produtos');
    cy.get('#continue-shopping').click();
    
    cy.allure().step('Verificar que sessão ainda está ativa');
    cy.url().should('include', '/inventory.html');
    cy.get('.shopping_cart_badge').should('contain', '1');
    
    cy.allure().tag('sessao');
    cy.allure().tag('persistencia');
    cy.allure().severity('high');
  });

  // CT03: Teste de múltiplas tentativas
  it('CT03 - Deve lidar com múltiplas tentativas de login', { 
    allure: true,
    description: 'Testa comportamento após múltiplas tentativas de login inválidas'
  }, () => {
    
    cy.allure().step('Executar 3 tentativas de login com credenciais inválidas');
    for (let i = 0; i < 3; i++) {
      cy.allure().step(`Tentativa ${i + 1} com credenciais erradas`);
      cy.get('#user-name').clear().type(`wrong_user_${i}`);
      cy.get('#password').clear().type('wrong_pass');
      cy.get('#login-button').click();
      
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Username and password do not match');
      
      if (i < 2) {
        cy.get('[data-test="error"] button').click();
      }
    }
    
    cy.allure().step('Realizar login com credenciais corretas após falhas');
    cy.get('#user-name').clear().type('standard_user');
    cy.get('#password').clear().type('secret_sauce');
    cy.get('#login-button').click();
    
    cy.allure().step('Verificar login bem-sucedido');
    cy.url().should('include', '/inventory.html');
    
    cy.allure().tag('segurança');
    cy.allure().tag('tentativas');
    cy.allure().severity('normal');
  });

  // Teste adicional: usuário bloqueado
  it('CT04 - Deve mostrar erro para usuário bloqueado', { 
    allure: true,
    description: 'Testa mensagem de erro para usuário bloqueado',
    issue: 'SAUCE-001' // Link para issue/bug tracking
  }, () => {
    
    cy.allure().step('Tentar login com usuário bloqueado');
    cy.get('#user-name').type('locked_out_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    
    cy.allure().step('Verificar mensagem de erro específica');
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out');
    
    cy.allure().step('Verificar que não houve redirecionamento');
    cy.url().should('not.include', '/inventory.html');
    
    cy.allure().tag('segurança');
    cy.allure().tag('bloqueio');
    cy.allure().severity('high');
  });
});