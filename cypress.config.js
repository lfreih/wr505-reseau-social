import { defineConfig } from "cypress";

export default defineConfig({
  // allowCypressEnv: false,

  e2e: {
    baseUrl: 'http://localhost:3000',
    video: true, // Enregistrer vidéos des tests
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
