import { LOGIN_ELEMENTS as elements } from "@elements/auth/login/login.elements";

class LoginPage{

    doLogin(userEmail, password){

        cy.get(elements.emailInput   ).type(userEmail);
        cy.get(elements.passwordInput).type(password);
        cy.get(elements.loginButton  ).click();
    }

    doLogout(){

        cy.get('.user-pic').should('be.visible').click()
        .then(()=>{
            cy.contains('Logout').click();
        })
    }
}

export const loginPage = new LoginPage();