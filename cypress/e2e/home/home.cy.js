import { homePage } from "@pages/home/home.page";
//import { homePage } from "../../support/pages/home/home.page";
import {HOME_ELEMENTS as elements} from "@elements/home/home.elements"; 
//import {HOME_ELEMENTS as elements} from "../../support/elements/home/home.elements";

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
})