import { faker } from '@faker-js/faker';

export const authFakeFactory = () => {
  return {
    username: faker.internet.username(),
    email   : faker.internet.email(),
    password: faker.internet.password({ length: 10 })
  };
};