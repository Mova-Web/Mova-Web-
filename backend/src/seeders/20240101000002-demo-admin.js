const bcrypt = require('bcryptjs');
const env = require('../config/env');

module.exports = {
  up: async (queryInterface) => {
    const hashed = await bcrypt.hash(env.seedAdmin.password, env.bcryptSaltRounds);
    await queryInterface.bulkInsert('admins', [
      {
        name: 'Store Owner',
        email: env.seedAdmin.email,
        password: hashed,
        role: 'super_admin',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('admins', null, {});
  },
};
