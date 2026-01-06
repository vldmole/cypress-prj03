//import {HOME_ELEMENTS as elements} from "@elements/home/home.elements.js";
import {HOME_ELEMENTS as elements} from "../../elements/home/home.elements";  
class HomePage {

    accessHomePage(){
        cy.visit('/');
    }

    accessLoginPage(){
        
        cy.contains(elements.header.loginAccessLinkText)
          .should('have.attr', 'href', '#/login')
          .click();
    }

    acessSignupPage(){
        cy.contains(elements.header.signupAccessLinkText)
          .should('have.attr', 'href', '#/login')
          .click();
    }
}

export const homePage = new HomePage();