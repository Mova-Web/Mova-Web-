module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('books', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: Sequelize.STRING(255), allowNull: false },
      slug: { type: Sequelize.STRING(280), allowNull: false, unique: true },
      author: { type: Sequelize.STRING(150), allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: true },
      isbn: { type: Sequelize.STRING(20), allowNull: true, unique: true },
      price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      discount_price: { type: Sequelize.DECIMAL(10, 2), allowNull: true },
      image: { type: Sequelize.STRING(255), allowNull: true },
      category_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'categories', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      stock_quantity: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      is_featured: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      language: { type: Sequelize.STRING(50), allowNull: true, defaultValue: 'English' },
      pages: { type: Sequelize.INTEGER, allowNull: true },
      published_year: { type: Sequelize.INTEGER, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
    await queryInterface.addIndex('books', ['title']);
    await queryInterface.addIndex('books', ['author']);
    await queryInterface.addIndex('books', ['category_id']);
    await queryInterface.addIndex('books', ['price']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('books');
  },
};
