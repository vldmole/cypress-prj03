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


Cypress.Commands.add('loginApi', (url, email, password)=>{
  
    cy.session([email, password], ()=>{
      
      cy.request({
        url: url,
        method: 'POST',
        body: { user:{
          email: email,
          password: password
        }}
      })
      .then( response => {
        expect(response.status).to.be.eq(200);
        const storage = {
          "headers":{
            "Authorization" : "Token " + response.body.user.token
          },
          "isAuth" : true,
          "loggedUser": response.body.user
        }
        const value = JSON.stringify(storage);
        window.localStorage.setItem("loggedUser", value);
      })
    }).as ("postLogin");
})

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