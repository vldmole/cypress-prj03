import {HOME_ELEMENTS as elements} from "@elements/home/home.elements.js";

class HomePage {

    accessHome(){
        cy.visit('/');
    }

    accessLoginPage(){
        this.accessHome();
        cy.contains(elements.header.loginAccessLinkText)
          .click();
    }

    accessSignupPage(){
        this.accessHome();
        cy.contains(elements.header.signupAccessLinkText)
          .click();
    }

    accessSourceCode(){
        this.accessHome();
        cy.contains(elements.header.sourceCodeAccessLinkText)
          .click();
    }

    accessNewArticlePage(){
        cy.contains(elements.header.newArticleLinkText)
        .click();
    }

    accessProfileMenu(){
        this.accessHome();
        cy.get(elements.header.profileMenu)
            .click();
    }

    accessProfile(){
        this.accessProfileMenu();
        return cy.contains(elements.header.profileMenuItems.profileLinkText).click()
    }
}

export const homePage = new HomePage();