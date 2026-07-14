module.exports = (sequelize, DataTypes) => {
  const RefreshToken = sequelize.define(
    'RefreshToken',
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      tokenId: { type: DataTypes.STRING(120), allowNull: false, unique: true },
      userId: { type: DataTypes.INTEGER, allowNull: false },
      userType: { type: DataTypes.ENUM('user', 'admin'), allowNull: false },
      expiresAt: { type: DataTypes.DATE, allowNull: false },
      revokedAt: { type: DataTypes.DATE, allowNull: true },
      userAgent: { type: DataTypes.STRING(255), allowNull: true },
      ipAddress: { type: DataTypes.STRING(45), allowNull: true },
    },
    {
      tableName: 'refresh_tokens',
      underscored: true,
      indexes: [{ fields: ['token_id'] }, { fields: ['user_id', 'user_type'] }],
    }
  );

  return RefreshToken;
};
