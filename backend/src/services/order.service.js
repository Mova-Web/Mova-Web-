const { sequelize, Order, OrderItem, Book, Payment, User } = require('../models');
const ApiError = require('../utils/ApiError');

const generateOrderNumber = () => {
  const date = new Date();
  const ymd = date.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${ymd}-${rand}`;
};

/**
 * Creates an order inside a DB transaction:
 * validates stock, snapshots prices, decrements inventory, computes total.
 * If anything fails, the whole operation is rolled back — no partial orders.
 */
const createOrder = async (userId, payload) => {
  return sequelize.transaction(async (t) => {
    const bookIds = payload.items.map((i) => i.bookId);
    const books = await Book.findAll({ where: { id: bookIds }, transaction: t, lock: t.LOCK.UPDATE });

    if (books.length !== bookIds.length) {
      throw ApiError.badRequest('One or more books in the order do not exist');
    }

    const bookMap = new Map(books.map((b) => [b.id, b]));
    let totalAmount = 0;
    const orderItemsData = [];

    for (const item of payload.items) {
      const book = bookMap.get(item.bookId);
      if (!book.isActive) throw ApiError.badRequest(`"${book.title}" is not currently available`);
      if (book.stockQuantity < item.quantity) {
        throw ApiError.badRequest(`Insufficient stock for "${book.title}"`);
      }

      const unitPrice = parseFloat(book.discountPrice || book.price);
      const subtotal = +(unitPrice * item.quantity).toFixed(2);
      totalAmount += subtotal;

      orderItemsData.push({
        bookId: book.id,
        bookTitle: book.title,
        unitPrice,
        quantity: item.quantity,
        subtotal,
      });

      book.stockQuantity -= item.quantity;
      await book.save({ transaction: t });
    }

    const order = await Order.create(
      {
        orderNumber: generateOrderNumber(),
        userId,
        totalAmount: +totalAmount.toFixed(2),
        status: 'pending',
        shippingFullName: payload.shippingFullName,
        shippingPhone: payload.shippingPhone,
        shippingAddress: payload.shippingAddress,
        shippingCity: payload.shippingCity,
        shippingCountry: payload.shippingCountry,
        shippingPostalCode: payload.shippingPostalCode || null,
        notes: payload.notes || null,
      },
      { transaction: t }
    );

    await OrderItem.bulkCreate(
      orderItemsData.map((i) => ({ ...i, orderId: order.id })),
      { transaction: t }
    );

    return order.id;
  }).then((orderId) => getOrderById(orderId));
};

const orderIncludes = [
  { model: OrderItem, as: 'items', include: [{ model: Book, as: 'book', attributes: ['id', 'title', 'image', 'slug'] }] },
  { model: Payment, as: 'payment' },
  { model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] },
];

const getOrderById = async (id) => {
  const order = await Order.findByPk(id, { include: orderIncludes });
  if (!order) throw ApiError.notFound('Order not found');
  return order;
};

/** Fetches an order but throws 403 if it doesn't belong to the requesting user. */
const getOrderForUser = async (id, userId) => {
  const order = await getOrderById(id);
  if (order.userId !== userId) throw ApiError.forbidden('You do not have access to this order');
  return order;
};

const getUserOrders = async (userId, { page = 1, limit = 10 } = {}) => {
  const offset = (page - 1) * limit;
  const { rows, count } = await Order.findAndCountAll({
    where: { userId },
    include: [{ model: OrderItem, as: 'items' }, { model: Payment, as: 'payment' }],
    order: [['createdAt', 'DESC']],
    limit,
    offset,
    distinct: true,
  });

  return { orders: rows, meta: { page, limit, total: count, totalPages: Math.max(Math.ceil(count / limit), 1) } };
};

const listAllOrders = async ({ page = 1, limit = 20, status } = {}) => {
  const offset = (page - 1) * limit;
  const where = {};
  if (status) where.status = status;

  const { rows, count } = await Order.findAndCountAll({
    where,
    include: orderIncludes,
    order: [['createdAt', 'DESC']],
    limit,
    offset,
    distinct: true,
  });

  return { orders: rows, meta: { page, limit, total: count, totalPages: Math.max(Math.ceil(count / limit), 1) } };
};

const VALID_TRANSITIONS = {
  pending: ['paid', 'cancelled'],
  paid: ['preparing', 'cancelled'],
  preparing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

const updateOrderStatus = async (id, newStatus) => {
  const order = await Order.findByPk(id);
  if (!order) throw ApiError.notFound('Order not found');

  const allowed = VALID_TRANSITIONS[order.status] || [];
  if (order.status !== newStatus && !allowed.includes(newStatus)) {
    throw ApiError.badRequest(`Cannot transition order from "${order.status}" to "${newStatus}"`);
  }

  order.status = newStatus;
  await order.save();
  return getOrderById(id);
};

module.exports = {
  createOrder,
  getOrderById,
  getOrderForUser,
  getUserOrders,
  listAllOrders,
  updateOrderStatus,
  generateOrderNumber,
};
