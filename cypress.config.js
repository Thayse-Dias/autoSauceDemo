const { defineConfig } = require("cypress");
const allureWriter = require('@shelex/cypress-allure-plugin/writer');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 30000,
    pageLoadTimeout: 30000,
    specPattern: 'cypress/e2e/specs/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    chromeWebSecurity: false,
    retries: {
      runMode: 2,
      openMode: 0
    },
    env: {
      allure: true,
      allureResultsPath: "allure-results"
    },
    
  video: true, // Habilita gravação de vídeo
  videoCompression: 32, // Compressão do vídeo (padrão: 32)
  videosFolder: 'cypress/videos', // Pasta para salvar vídeos
  screenshotOnRunFailure: true, // Tira screenshots em falhas
  screenshotsFolder: 'cypress/screenshots', // Pasta para salvar screenshots

    setupNodeEvents(on, config) {
      // Plugin do Allure
      allureWriter(on, config);
      
      // Adicionar screenshots automáticos em caso de falha
      on('after:spec', (spec, results) => {
        if (results && results.stats.failures > 0) {
          // Screenshots já são feitos automaticamente pelo Cypress
          console.log(`Spec ${spec.name} failed with ${results.stats.failures} failures`);
        }
      });
      
      return config;
    },
  },
});