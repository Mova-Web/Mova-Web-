module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('refresh_tokens', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      token_id: { type: Sequelize.STRING(120), allowNull: false, unique: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      user_type: { type: Sequelize.ENUM('user', 'admin'), allowNull: false },
      expires_at: { type: Sequelize.DATE, allowNull: false },
      revoked_at: { type: Sequelize.DATE, allowNull: true },
      user_agent: { type: Sequelize.STRING(255), allowNull: true },
      ip_address: { type: Sequelize.STRING(45), allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('refresh_tokens', ['token_id']);
    await queryInterface.addIndex('refresh_tokens', ['user_id', 'user_type']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('refresh_tokens');
  },
};
