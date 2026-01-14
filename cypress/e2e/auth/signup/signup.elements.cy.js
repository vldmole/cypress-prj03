import { homePage } from "@pages/home/home.page";
import {SIGNUP_ELEMENTS as elements} from "@elements/auth/signup/signup.elements";

describe("Validation of registration page elements", ()=>{

    it("Should validate the required elements of signup page", ()=>{

        homePage.accessSignupPage();

        cy.get(elements.usernameInput)
          .should('be.visible')
          .should('have.attr', 'placeholder', 'Your Name');

        cy.get(elements.emailInput)
          .should('be.visible')
          .should('have.attr', 'placeholder', 'Email');
        
        cy.get(elements.passwordInput)
          .should('be.visible')
          .should('have.attr', 'placeholder', 'Password');
    
        cy.get(elements.signupButton)
          .should('be.visible');
    })

})