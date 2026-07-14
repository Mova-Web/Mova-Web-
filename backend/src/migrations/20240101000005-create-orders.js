module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('orders', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      order_number: { type: Sequelize.STRING(30), allowNull: false, unique: true },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      total_amount: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      status: {
        type: Sequelize.ENUM('pending', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      shipping_full_name: { type: Sequelize.STRING(150), allowNull: false },
      shipping_phone: { type: Sequelize.STRING(20), allowNull: false },
      shipping_address: { type: Sequelize.STRING(255), allowNull: false },
      shipping_city: { type: Sequelize.STRING(100), allowNull: false },
      shipping_country: { type: Sequelize.STRING(100), allowNull: false },
      shipping_postal_code: { type: Sequelize.STRING(20), allowNull: true },
      notes: { type: Sequelize.STRING(500), allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('orders', ['user_id']);
    await queryInterface.addIndex('orders', ['status']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('orders');
  },
};
