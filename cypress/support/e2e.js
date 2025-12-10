// Importar o plugin do Allure
import '@shelex/cypress-allure-plugin';

// Importar comandos customizados (se houver)
import './commands';

// Configurar onbeforeunload para evitar alertas
Cypress.on('window:before:load', (win) => {
  Object.defineProperty(win, 'onbeforeunload', { value: undefined });
});

// Comandos customizados para Allure
Cypress.Allure.reporterSetup = {
  targetDir: "allure-results"
};

// Adicionar metadados aos testes
Cypress.Allure.displayName = (name) => {
  return `🧪 ${name}`;
};