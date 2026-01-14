import { API_ENDPOINTS } from "@api/endpoints";

class ArticleApiHelper{

    postArticle(article, headers){

        return cy.request({
            method: 'POST',
            url: API_ENDPOINTS.articles,
            headers: headers,
            body: {article},
        }).then(response =>{
            expect(response.status).to.be.eq(201);
        })
    }
}

export const helper = new ArticleApiHelper();