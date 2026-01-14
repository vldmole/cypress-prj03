import { loginPage } from "@pages/auth/login/login.page";
import { articlePage } from "./article.page";
import { homePage } from "@pages/home/home.page";
import {helper as articleApi} from "./article.api.helper"
import { articleFactory } from "./article.fake.factory";

import { API_ENDPOINTS } from "@api/endpoints";

describe ('Article Page Test Suit', ()=>{

    /*
    beforeEach('Should navigate until the article page', ()=>{

        homePage.accessLoginPage();
        loginPage.doLogin(Cypress.env('DEFAULT_EMAIL'), Cypress.env('DEFAULT_PASSWORD'));
        homePage.accessNewArticlePage();
    })
    */

    beforeEach('Should login', ()=>{

        cy.loginApi(
            API_ENDPOINTS.users.login,
            Cypress.env('DEFAULT_EMAIL'),
            Cypress.env('DEFAULT_PASSWORD')
        ).as('session');
    })

    it('Should validate the elements on the article editor page', ()=>{
        cy.visit(API_ENDPOINTS.articleEditor);
        articlePage.validate();
    })


    it('Should create a new article', ()=>{

        cy.intercept('POST', API_ENDPOINTS.articles).as('postArticle');
        cy.visit(API_ENDPOINTS.articleEditor);

        const article = articleFactory.create();
        articlePage.fillArticleForm(article.title, article.description, 
                                    article.body , article.tagList.join(', ') );
        articlePage.publishArticle()
        .then(()=>{

            cy.wait('@postArticle').then(({response}) =>{
                expect(response.statusCode).to.eq(201);
            })
            
            cy.get('@articleTitle')
            .then(()=>{
                cy.url().should('include','/article/');
                cy.contains(article.title);
                cy.wrap(article.tagList).each(tag=> cy.contains(tag));
            })
        })
    })


    function deleteArticle(title){

        homePage.accessProfile();
        cy.contains(title).click();
        
        cy.intercept('DELETE', API_ENDPOINTS.articles+"/**").as('deleteArticle');
        cy.contains('Delete Article').click().then(()=>{
            cy.wait('@deleteArticle').its('response.statusCode').should('eq', 200);
        })
    }

    it('Should delete an article', ()=>{
        
        const loggedUser = JSON.parse(window.localStorage.getItem('loggedUser'));
        const article = articleFactory.create();

        articleApi.postArticle(article, loggedUser.headers)
        .then(() =>{
            deleteArticle(article.title);        
        })
    })

    function deleteAllArticles() {
        
        cy.intercept('GET', API_ENDPOINTS.articles + '?author**').as('getArticles');
        cy.intercept('DELETE', API_ENDPOINTS.articles + "/**").as('deleteArticle');
        
        homePage.accessProfile();
        
        cy.wait('@getArticles')
        .then(() => {
   
            cy.get('body').then(($body) => {
                if ($body.text().includes("doesn't have articles"))
                    return;
   
                cy.contains('My Articles').should('be.visible');
                cy.get('a.preview-link').first().click();
                cy.contains('Delete Article').click();
                cy.wait('@deleteArticle')
                .then((res) => {
                    expect(res.response.statusCode).to.be.oneOf([200, 204]);
        
                    cy.contains('Delete Article').should('not.exist').then(() => {
                        deleteAllArticles();
                    });
                });
            }) 
        });
    }

    it('Should delete all recent articles', ()=>{

        const loggedUser = JSON.parse(window.localStorage.getItem('loggedUser'));
        deleteAllArticles(loggedUser);
    })
})