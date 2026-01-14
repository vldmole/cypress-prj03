import { authFakeFactory } from "@factories/auth.factory";
import { homePage } from "@pages/home/home.page";
import { loginPage } from "@pages/auth/login/login.page";
import { API_ENDPOINTS as endpoints} from "@api/endpoints";

describe("Login test suit with dynamic fake data", ()=>{

    const credentials = [];
    const users = [];

    before(()=>{

        Array.from({ length: 5 }, () => authFakeFactory())
        .forEach((user) => {
            cy.registerUser(endpoints.users.base, user)
            .then(response => {
                if(response.status == 200){
                    users.push(user);
                    credentials.push(response.body.user);
                }
            })
        })
    })


    it("Should login dynamic users successfully", ()=>{

        users.forEach(user=>{
            
            homePage.accessLoginPage();
            cy.intercept('POST', endpoints.users.login).as('postLogin');
            cy.intercept('GET', endpoints.user).as('getUser')
        
            loginPage.doLogin(user.email, user.password);

            cy.wait('@postLogin').its('response.statusCode').should('eq', 200);
        
            cy.wait('@getUser').then( interception => {

                const response = interception.response;
                expect(response.statusCode).to.eq(200);
                
                const body = response.body;
                expect(body).to.not.be.undefined;

                const credential = body.user;
                expect(credential).to.not.be.undefined;
                expect(credential).to.have.property('username', user.username);
                expect(credential).to.have.property('email', user.email);
                expect(credential).to.have.property('token').to.be.an('string').and.to.not.be.empty;

                loginPage.doLogout();
            })
        })
    })

    after(()=>{
        credentials.forEach(Credential =>{
            //there are no way to delete a user.
        })
    });
})
