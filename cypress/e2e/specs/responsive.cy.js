describe("Testes de Responsividade", () => {
  beforeEach(() => {
    cy.allure().epic("Testes de Responsividade").feature("Compatibilidade Multi-dispositivo")
  })

  const viewports = [
    { width: 1920, height: 1080, name: "desktop" },
    { width: 768, height: 1024, name: "tablet" },
    { width: 375, height: 667, name: "mobile" },
  ]

  viewports.forEach((viewport) => {
    context(`Testando em ${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      beforeEach(() => {
        cy.allure()
          .parameter("viewport", viewport.name)
          .parameter("width", viewport.width)
          .parameter("height", viewport.height)

        cy.viewport(viewport.width, viewport.height)
        cy.visit("/")
      })

      it("Deve exibir a página de login corretamente", () => {
        cy.allure().story("Validação de elementos de login").severity("critical").tag("login", "ui", viewport.name)

        cy.allure().step("Verificar visibilidade dos elementos básicos")
        cy.get("#user-name").should("be.visible")
        cy.get("#password").should("be.visible")
        cy.get("#login-button").should("be.visible")

        cy.allure().step("Verificar que os campos estão habilitados")
        cy.get("#user-name").should("be.enabled")
        cy.get("#password").should("be.enabled")
        cy.get("#login-button").should("be.enabled")

        cy.allure().step("Verificar layout específico")
        cy.get(".login_logo").should("be.visible")
      })

      it("Deve permitir login e navegação", () => {
        cy.allure()
          .story("Fluxo completo de login e logout")
          .severity("blocker")
          .tag("login", "navigation", "menu", viewport.name)

        cy.allure().step("Realizar login com credenciais válidas")
        cy.get("#user-name").type("standard_user")
        cy.get("#password").type("secret_sauce")
        cy.get("#login-button").click()

        cy.allure().step("Verificar redirecionamento para página de produtos")
        cy.url().should("include", "/inventory.html")
        cy.get(".title").should("contain", "Products")
        cy.get(".inventory_list").should("be.visible")
        cy.get(".inventory_item").should("have.length.at.least", 1)

        cy.allure().step("Verificar e interagir com menu hamburguer")
        if (viewport.width <= 768) {
          cy.get("body").then(($body) => {
            if ($body.find(".bm-menu").is(":visible")) {
              cy.get(".bm-overlay").click({ force: true })
              cy.wait(500)
            }
          })

          cy.get("#react-burger-menu-btn").should("be.visible")
          cy.get("#react-burger-menu-btn").click({ force: true })
          cy.get("#logout_sidebar_link", { timeout: 5000 }).should("be.visible")
        } else {
          cy.get("#react-burger-menu-btn").should("exist")
          cy.get("#react-burger-menu-btn").click({ force: true })
          cy.get("#logout_sidebar_link", { timeout: 5000 }).should("be.visible")
        }

        cy.allure().step("Realizar logout")
        cy.get("#logout_sidebar_link").click({ force: true })

        cy.allure().step("Verificar retorno à página de login")
        cy.get("#login-button").should("be.visible")
        cy.url().should("eq", cy.config().baseUrl + "/")
      })
    })
  })

  // Teste adicional: verificar que elementos não quebram em diferentes resoluções
  it("Deve manter funcionalidade básica em todas as resoluções", () => {
    cy.allure().story("Validação cross-browser").severity("normal").tag("responsiveness", "compatibility")

    viewports.forEach((viewport) => {
      cy.allure().step(`Testar funcionalidade em ${viewport.name} (${viewport.width}x${viewport.height})`)
      cy.viewport(viewport.width, viewport.height)
      cy.visit("/")

      cy.allure().step("Testar login rápido")
      cy.get("#user-name").type("standard_user")
      cy.get("#password").type("secret_sauce")
      cy.get("#login-button").click()

      cy.allure().step("Verificar sucesso do login")
      cy.url().should("include", "/inventory.html")

      cy.allure().step("Voltar para página de login")
      cy.visit("/")

      cy.allure().step("Verificar reset dos campos")
      cy.get("#user-name").should("have.value", "")
      cy.get("#password").should("have.value", "")
    })
  })
})
