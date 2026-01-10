// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('registerUser', (endpoint, userData) => {

  cy.request({
    method: 'POST',
    url: endpoint, 
    body: { user : userData },
    failOnStatusCode: false
  });

});

Cypress.Commands.add('registerManyUsers', (endpoint, users) => {
    
    const credentials = [];
    cy.wrap(users).each((user) => {
        cy.request({
            method: 'POST',
            url: endpoint, 
            body: { user : user },
            failOnStatusCode: false
        })
        .then((interception) => {
            credentials.push(interception.body.user.token);
      });
    })
    .then(() => {
        cy.wrap(credentials);
    });
});