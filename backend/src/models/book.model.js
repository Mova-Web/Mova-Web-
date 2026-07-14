module.exports = (sequelize, DataTypes) => {
  const Book = sequelize.define(
    'Book',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: DataTypes.STRING(255), allowNull: false },
      slug: { type: DataTypes.STRING(280), allowNull: false, unique: true },
      author: { type: DataTypes.STRING(150), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      isbn: { type: DataTypes.STRING(20), allowNull: true, unique: true },
      price: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
      discountPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
      image: { type: DataTypes.STRING(255), allowNull: true },
      categoryId: { type: DataTypes.INTEGER, allowNull: false },
      stockQuantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      isFeatured: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
      language: { type: DataTypes.STRING(50), allowNull: true, defaultValue: 'English' },
      pages: { type: DataTypes.INTEGER, allowNull: true },
      publishedYear: { type: DataTypes.INTEGER, allowNull: true },
    },
    {
      tableName: 'books',
      underscored: true,
      indexes: [
        { fields: ['title'] },
        { fields: ['author'] },
        { fields: ['category_id'] },
        { fields: ['price'] },
      ],
    }
  );

  return Book;
};
