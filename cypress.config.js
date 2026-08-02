// Cypress config for the OrangeHRM demo e2e suite (login and admin modules).
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {

    // Each it() gets a fresh page/session, so beforeEach re-logs in every test.
    testIsolation: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
