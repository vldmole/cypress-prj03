import { SIGNUP_ELEMENTS as elements } from "@elements/auth/signup/signup.elements";

class SignupPage{

    registerUser(username, email, password){
        
        cy.get(elements.username     ).type(username);
        cy.get(elements.emailInput   ).type(email);
        cy.get(elements.passwordInput).type(password);
        cy.get(elements.signupButton ).click();
    }
}

export const signupPage = new SignupPage();