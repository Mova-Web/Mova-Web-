module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define(
    'Payment',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      orderId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
      provider: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'stripe' },
      providerPaymentId: { type: DataTypes.STRING(255), allowNull: true }, // Stripe PaymentIntent id
      clientSecret: { type: DataTypes.STRING(255), allowNull: true },
      amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      currency: { type: DataTypes.STRING(10), allowNull: false, defaultValue: 'usd' },
      status: {
        type: DataTypes.ENUM('initiated', 'succeeded', 'failed', 'refunded'),
        allowNull: false,
        defaultValue: 'initiated',
      },
      rawResponse: { type: DataTypes.JSON, allowNull: true },
      paidAt: { type: DataTypes.DATE, allowNull: true },
    },
    {
      tableName: 'payments',
      underscored: true,
    }
  );

  return Payment;
};
