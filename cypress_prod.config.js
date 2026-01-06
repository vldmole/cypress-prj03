

import { defineConfig } from "cypress";
import webpack from "@cypress/webpack-preprocessor";
import path from "path";

export default defineConfig({
  env: {
    DEFAULT_NAME: "test",
    DEFAULT_EMAIL: "email@email.com",
    DEFAULT_PASSWORD: 1234567890
  },
  e2e: {
    baseUrl : "https://conduit-realworld-example-app.fly.dev",

    setupNodeEvents(on, config) {
      const options = {
        webpackOptions: {
          resolve: {
            alias: {
              "@pages": path.resolve(__dirname, "cypress/support/pages"),
              "@elements": path.resolve(__dirname, "cypress/support/elements"),
            },
          },
        },
      };
      on("file:preprocessor", webpack(options));
      return config;
    },
  },
});