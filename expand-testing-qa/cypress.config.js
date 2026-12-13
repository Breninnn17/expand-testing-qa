const { defineConfig } = require('cypress');
module.exports = defineConfig({ e2e: { baseUrl: 'https://practice.expandtesting.com', testIsolation: true }, defaultCommandTimeout: 15000, retries: 0, video: true, screenshotOnRunFailure: true });
