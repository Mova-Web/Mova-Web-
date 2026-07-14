const bcrypt = require('bcryptjs');
const env = require('../config/env');

module.exports = {
  up: async (queryInterface) => {
    const hashed = await bcrypt.hash('Password123!', env.bcryptSaltRounds);
    await queryInterface.bulkInsert('users', [
      {
        first_name: 'Jane',
        last_name: 'Doe',
        email: 'jane.doe@example.com',
        password: hashed,
        phone: '+1 555 010 2020',
        address: '221B Baker Street',
        city: 'London',
        country: 'United Kingdom',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', null, {});
  },
};
