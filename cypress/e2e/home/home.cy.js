
import {HOME_ELEMENTS as elements} from "@elements/home/home.elements"; 


describe( "Home test suit", ()=>{

    beforeEach(()=>{
      cy.visit('/');
    })

    it("Should have 'Login' button", ()=>{

      cy.contains(elements.header.loginAccessLinkText)
        .should('have.attr', 'href', '#/login');
    });

    it("Should have 'Sign Up' button", ()=>{

      cy.contains(elements.header.signupAccessLinkText)
        .should('have.attr', 'href', '#/register');
    })

    it("Should have a 'Home' button", ()=>{
      
      cy.contains(elements.header.homeAccessLinkText)
        .should('have.attr', 'href', '#/');
    })

    it("Should have a 'Source Code' button", ()=>{
      
      cy.contains(elements.header.sourceCodeAccessLinkText)
        .should('have.attr', 'href', 'https://github.com/TonyMckes/conduit-realworld-example-app')
    })
})