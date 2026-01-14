import { homePage } from "@pages/home/home.page"
import { LOGIN_ELEMENTS as elements } from "@elements/auth/login/login.elements";
import { loginPage } from "@pages/auth/login/login.page";
import { API_ENDPOINTS as endpoints} from "@api/endpoints";

describe("Login test suit",()=>{


    beforeEach(()=>{
        homePage.accessLoginPage();
    });

    it("Should fail with unknown email", ()=>{
       
        const unknownEmail = 'xyz@unknown.com';
        const invalidPassword = 'xyz_123';

        cy.intercept('POST', endpoints.users.login).as('postLogin');
        loginPage.doLogin(unknownEmail, invalidPassword);

        cy.wait('@postLogin')
          .its('response.statusCode').should('eq', 404);

        cy.contains(elements.stringEmailNotFound);
    })

    it("Should fail with invalid password", ()=>{

        const email = Cypress.env('DEFAULT_EMAIL');
        const invalidPassword = 'xyz_123';
        cy.intercept('POST', endpoints.users.login).as('postLogin');
        loginPage.doLogin(email, invalidPassword);

        cy.wait('@postLogin')
          .its('response.statusCode').should('eq', 422);

        cy.contains(elements.stringWrongCombination);
    })

    it("Should Login successfully", ()=>{

        cy.intercept('POST', endpoints.users.login).as('postLogin');
        cy.intercept('GET', endpoints.user).as('getUser')
        
        loginPage.doLogin(Cypress.env('DEFAULT_EMAIL'), Cypress.env('DEFAULT_PASSWORD'));

        cy.wait('@postLogin').its('response.statusCode').should('eq', 200);
        
        cy.wait('@getUser').then( interception => {

            const response = interception.response;
            expect(response.statusCode).to.eq(200);
            
            const body = response.body;
            expect(body).to.not.be.undefined;

            const user = body.user;
            expect(user).to.not.be.undefined;
            expect(user).to.have.property('username')
            expect(user).to.have.property('email', 'email@email.com')
            expect(user).to.have.property('token').to.be.an('string').and.to.not.be.empty;

            loginPage.doLogout();
        })
    })
})