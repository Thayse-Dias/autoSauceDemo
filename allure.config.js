module.exports = {
  resultsDir: "./allure-results",
  reportDir: "./allure-report",
  historyDir: "./allure-history",
  // Opções adicionais
  categories: [
    {
      name: "Testes Falhos",
      messageRegex: ".*Error.*",
      matchedStatuses: ["failed"]
    },
    {
      name: "Testes Quebrados",
      traceRegex: ".*RuntimeException.*",
      matchedStatuses: ["broken"]
    },
    {
      name: "Testes Ignorados",
      messageRegex: ".*ignored.*",
      matchedStatuses: ["skipped"]
    },
    {
      name: "Problemas de Configuração",
      messageRegex: ".*config.*",
      matchedStatuses: ["failed"]
    },
    {
      name: "Flaky Tests",
      messageRegex: ".*flaky.*",
      matchedStatuses: ["failed", "passed"]
    }
  ],
  environmentInfo: {
    "Cypress Version": Cypress.version,
    "Node Version": process.version,
    "OS": process.platform,
    "Browser": "Electron"
  }
};