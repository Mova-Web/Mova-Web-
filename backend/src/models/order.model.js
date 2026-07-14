module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define(
    'Order',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      orderNumber: { type: DataTypes.STRING(30), allowNull: false, unique: true },
      userId: { type: DataTypes.INTEGER, allowNull: false },
      totalAmount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      status: {
        type: DataTypes.ENUM('pending', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
      },
      shippingFullName: { type: DataTypes.STRING(150), allowNull: false },
      shippingPhone: { type: DataTypes.STRING(20), allowNull: false },
      shippingAddress: { type: DataTypes.STRING(255), allowNull: false },
      shippingCity: { type: DataTypes.STRING(100), allowNull: false },
      shippingCountry: { type: DataTypes.STRING(100), allowNull: false },
      shippingPostalCode: { type: DataTypes.STRING(20), allowNull: true },
      notes: { type: DataTypes.STRING(500), allowNull: true },
    },
    {
      tableName: 'orders',
      underscored: true,
      indexes: [{ fields: ['user_id'] }, { fields: ['status'] }, { fields: ['order_number'] }],
    }
  );

  return Order;
};
