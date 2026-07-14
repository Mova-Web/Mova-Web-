const { sequelize } = require('../config/database');
const { DataTypes } = require('sequelize');

const User = require('./user.model')(sequelize, DataTypes);
const Admin = require('./admin.model')(sequelize, DataTypes);
const Category = require('./category.model')(sequelize, DataTypes);
const Book = require('./book.model')(sequelize, DataTypes);
const Order = require('./order.model')(sequelize, DataTypes);
const OrderItem = require('./orderItem.model')(sequelize, DataTypes);
const Payment = require('./payment.model')(sequelize, DataTypes);
const ContactMessage = require('./contactMessage.model')(sequelize, DataTypes);
const RefreshToken = require('./refreshToken.model')(sequelize, DataTypes);

/* ------------------------- Associations ------------------------- */

// Category -> Books (1:N)
Category.hasMany(Book, { foreignKey: 'categoryId', as: 'books', onDelete: 'RESTRICT' });
Book.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

// User -> Orders (1:N)
User.hasMany(Order, { foreignKey: 'userId', as: 'orders', onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Order -> OrderItems (1:N)
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Book -> OrderItems (1:N)
Book.hasMany(OrderItem, { foreignKey: 'bookId', as: 'orderItems' });
OrderItem.belongsTo(Book, { foreignKey: 'bookId', as: 'book' });

// Order -> Payment (1:1)
Order.hasOne(Payment, { foreignKey: 'orderId', as: 'payment', onDelete: 'CASCADE' });
Payment.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// User -> RefreshTokens (1:N) — userType column disambiguates user vs admin
User.hasMany(RefreshToken, { foreignKey: 'userId', constraints: false, scope: { userType: 'user' }, as: 'refreshTokens' });
Admin.hasMany(RefreshToken, { foreignKey: 'userId', constraints: false, scope: { userType: 'admin' }, as: 'refreshTokens' });

module.exports = {
  sequelize,
  User,
  Admin,
  Category,
  Book,
  Order,
  OrderItem,
  Payment,
  ContactMessage,
  RefreshToken,
};
