import { ARTICLE_ELEMENTS as elements} from "./article.elements";


class ArticlePage {

    validate(){
        const BE_VISIBLE = 'be.visible';
        
        cy.get(elements.inputTitle)      .should(BE_VISIBLE);
        cy.get(elements.inputDescription).should(BE_VISIBLE);
        cy.get(elements.inputText)       .should(BE_VISIBLE);
        cy.get(elements.inputTag)        .should(BE_VISIBLE);
        cy.get(elements.btnPublish)      .should(BE_VISIBLE);
    }

    fillArticleForm(title, description, text, tag){

        cy.get(elements.inputTitle).type(title).as('articleTitle');
        cy.get(elements.inputDescription).type(description);
        cy.get(elements.inputText).type(text);
        cy.get(elements.inputTag).type(tag);
    }

    publishArticle(){
        return cy.get(elements.btnPublish).click();
    }
}

export const articlePage = new ArticlePage(); 