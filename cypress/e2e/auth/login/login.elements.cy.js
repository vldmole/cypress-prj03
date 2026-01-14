import { homePage } from "@pages/home/home.page"
import { LOGIN_ELEMENTS as elements } from "@elements/auth/login/login.elements";

describe("Login page content test suit", ()=>{

    it("Should validate the basic elements of login page", ()=>{

        homePage.accessLoginPage();

        cy.get(elements.emailInput)
          .should('be.visible')
          .should('have.attr', 'placeholder', 'Email');
        
        cy.get(elements.passwordInput)
          .should('be.visible')
          .should('have.attr', 'placeholder', 'Password');
    
        cy.get(elements.loginButton)
          .should('be.visible');
        
        cy.contains(elements.registerLinkText)
          .should('have.attr', 'href', '#/register');
    })

})