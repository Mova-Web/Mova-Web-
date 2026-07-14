const { Op } = require('sequelize');
const { Order, User, Book, sequelize } = require('../models');

/** Aggregates the key admin dashboard metrics in parallel for a fast single response. */
const getStats = async () => {
  const [totalSalesResult, totalOrders, totalUsers, totalProducts, ordersByStatus, recentOrders, lowStockBooks] =
    await Promise.all([
      Order.sum('totalAmount', { where: { status: { [Op.in]: ['paid', 'preparing', 'shipped', 'delivered'] } } }),
      Order.count(),
      User.count(),
      Book.count(),
      Order.findAll({
        attributes: ['status', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
        group: ['status'],
      }),
      Order.findAll({
        limit: 5,
        order: [['createdAt', 'DESC']],
        include: [{ model: User, as: 'user', attributes: ['firstName', 'lastName', 'email'] }],
      }),
      Book.findAll({
        where: { stockQuantity: { [Op.lte]: 5 }, isActive: true },
        order: [['stockQuantity', 'ASC']],
        limit: 10,
        attributes: ['id', 'title', 'stockQuantity'],
      }),
    ]);

  return {
    totalSales: +(totalSalesResult || 0).toFixed(2),
    totalOrders,
    totalUsers,
    totalProducts,
    ordersByStatus: ordersByStatus.map((o) => ({ status: o.status, count: Number(o.get('count')) })),
    recentOrders,
    lowStockBooks,
  };
};

/** Daily sales totals for the last N days — powers a revenue chart on the dashboard. */
const getSalesTrend = async (days = 14) => {
  const since = new Date();
  since.setDate(since.getDate() - days);

  const rows = await Order.findAll({
    attributes: [
      [sequelize.fn('DATE', sequelize.col('created_at')), 'date'],
      [sequelize.fn('SUM', sequelize.col('total_amount')), 'total'],
      [sequelize.fn('COUNT', sequelize.col('id')), 'orders'],
    ],
    where: {
      createdAt: { [Op.gte]: since },
      status: { [Op.in]: ['paid', 'preparing', 'shipped', 'delivered'] },
    },
    group: [sequelize.fn('DATE', sequelize.col('created_at'))],
    order: [[sequelize.fn('DATE', sequelize.col('created_at')), 'ASC']],
  });

  return rows.map((r) => ({
    date: r.get('date'),
    total: +parseFloat(r.get('total')).toFixed(2),
    orders: Number(r.get('orders')),
  }));
};

module.exports = { getStats, getSalesTrend };
