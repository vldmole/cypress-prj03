

import { defineConfig } from "cypress";
import webpack from "@cypress/webpack-preprocessor";
import path from "path";

export default defineConfig({
  env: {
    DEFAULT_NAME: "test",
    DEFAULT_EMAIL: "email@email.com",
    DEFAULT_PASSWORD: "123456",
  },
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.js',
    baseUrl : "https://conduit-realworld-example-app.fly.dev",

    setupNodeEvents(on, config) {
      const options = {
        webpackOptions: {
          resolve: {
            alias: {
              "@pages"    : path.resolve(__dirname, "cypress/support/pages"),
              "@elements" : path.resolve(__dirname, "cypress/support/elements"),
              "@api"      : path.resolve(__dirname, "cypress/support/api"),
              "@factories": path.resolve(__dirname, "cypress/support/factories"),
            },
          },
        },
      };
      on("file:preprocessor", webpack(options));
      return config;
    },
  },
});