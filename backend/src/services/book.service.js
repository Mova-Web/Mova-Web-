const { Op } = require('sequelize');
const { Book, Category } = require('../models');
const ApiError = require('../utils/ApiError');

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Builds a unique slug for a book title, appending a numeric suffix on collision. */
const buildUniqueSlug = async (title, excludeId = null) => {
  const base = slugify(title);
  let slug = base;
  let counter = 1;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const where = { slug };
    if (excludeId) where.id = { [Op.ne]: excludeId };
    const exists = await Book.findOne({ where });
    if (!exists) return slug;
    counter += 1;
    slug = `${base}-${counter}`;
  }
};

const SORT_MAP = {
  newest: [['createdAt', 'DESC']],
  price_asc: [['price', 'ASC']],
  price_desc: [['price', 'DESC']],
  title_asc: [['title', 'ASC']],
  title_desc: [['title', 'DESC']],
};

/** Get books with search, category/price filters, sorting, and pagination. */
const listBooks = async (query) => {
  const page = parseInt(query.page, 10) || 1;
  const limit = Math.min(parseInt(query.limit, 10) || 12, 100);
  const offset = (page - 1) * limit;

  const where = { isActive: true };

  if (query.search) {
    where[Op.or] = [
      { title: { [Op.like]: `%${query.search}%` } },
      { author: { [Op.like]: `%${query.search}%` } },
    ];
  }

  if (query.categoryId) where.categoryId = query.categoryId;

  if (query.minPrice || query.maxPrice) {
    where.price = {};
    if (query.minPrice) where.price[Op.gte] = query.minPrice;
    if (query.maxPrice) where.price[Op.lte] = query.maxPrice;
  }

  if (query.featured === 'true') where.isFeatured = true;

  const order = SORT_MAP[query.sort] || SORT_MAP.newest;

  const { rows, count } = await Book.findAndCountAll({
    where,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
    order,
    limit,
    offset,
    distinct: true,
  });

  return {
    books: rows,
    meta: {
      page,
      limit,
      total: count,
      totalPages: Math.max(Math.ceil(count / limit), 1),
    },
  };
};

const getBookById = async (id) => {
  const book = await Book.findByPk(id, {
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
  });
  if (!book) throw ApiError.notFound('Book not found');
  return book;
};

const getBookBySlug = async (slug) => {
  const book = await Book.findOne({
    where: { slug },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
  });
  if (!book) throw ApiError.notFound('Book not found');
  return book;
};

const createBook = async (payload, imagePath) => {
  const category = await Category.findByPk(payload.categoryId);
  if (!category) throw ApiError.badRequest('Selected category does not exist');

  const slug = await buildUniqueSlug(payload.title);

  const book = await Book.create({
    ...payload,
    slug,
    image: imagePath || payload.image || null,
  });

  return book;
};

const updateBook = async (id, payload, imagePath) => {
  const book = await Book.findByPk(id);
  if (!book) throw ApiError.notFound('Book not found');

  if (payload.categoryId) {
    const category = await Category.findByPk(payload.categoryId);
    if (!category) throw ApiError.badRequest('Selected category does not exist');
  }

  if (payload.title && payload.title !== book.title) {
    payload.slug = await buildUniqueSlug(payload.title, id);
  }

  if (imagePath) payload.image = imagePath;

  await book.update(payload);
  return book;
};

const deleteBook = async (id) => {
  const book = await Book.findByPk(id);
  if (!book) throw ApiError.notFound('Book not found');
  await book.destroy();
};

const adjustStock = async (id, delta) => {
  const book = await Book.findByPk(id);
  if (!book) throw ApiError.notFound('Book not found');
  const newQty = book.stockQuantity + delta;
  if (newQty < 0) throw ApiError.badRequest('Insufficient stock');
  book.stockQuantity = newQty;
  await book.save();
  return book;
};

module.exports = {
  listBooks,
  getBookById,
  getBookBySlug,
  createBook,
  updateBook,
  deleteBook,
  adjustStock,
  buildUniqueSlug,
};
