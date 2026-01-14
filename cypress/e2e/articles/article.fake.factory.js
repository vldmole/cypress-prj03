import { faker } from "@faker-js/faker";

export const articleFactory = {
    create() {
        return  {
            title       : faker.book.title(),
            description : faker.lorem.paragraph(),
            body    : faker.lorem.paragraphs(3),
            tagList : Array.from({ length: 3 },()=>faker.lorem.word()),
        }
    }
}