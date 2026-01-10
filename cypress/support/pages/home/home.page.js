import {HOME_ELEMENTS as elements} from "@elements/home/home.elements.js";

class HomePage {

    accessHomePage(){
        cy.visit('/');
    }

    accessLoginPage(){
        this.accessHomePage();
        cy.contains(elements.header.loginAccessLinkText)
          .click();
    }

    acessSignupPage(){
        this.accessHomePage();
        cy.contains(elements.header.signupAccessLinkText)
          .click();
    }

    acessSourceCode(){
        this.accessHomePage();
        cy.contains(elements.header.sourceCodeAccessLinkText)
          .click();
    }
}

export const homePage = new HomePage();