// __tests__/formatUser.test.js
const { formatUser } = require('../src/formatUser');

test('formatea usuario correctamente', () => {
  const user = {
    firstName: 'Luis',
    lastName: 'Felipe',
    email: 'LUIS@GMAIL.COM'
  };

  expect(formatUser(user)).toMatchSnapshot();
});
