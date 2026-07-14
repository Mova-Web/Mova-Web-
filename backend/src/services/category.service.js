const { Category, Book } = require('../models');
const { sequelize } = require('../models');
const ApiError = require('../utils/ApiError');

const slugify = (str) =>
  str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const listCategories = async () => {
  return Category.findAll({
    attributes: {
      include: [[sequelize.fn('COUNT', sequelize.col('books.id')), 'bookCount']],
    },
    include: [{ model: Book, as: 'books', attributes: [] }],
    group: ['Category.id'],
    order: [['name', 'ASC']],
    subQuery: false,
  });
};

const createCategory = async ({ name, description }) => {
  const existing = await Category.findOne({ where: { name } });
  if (existing) throw ApiError.conflict('A category with this name already exists');

  return Category.create({ name, description, slug: slugify(name) });
};

const updateCategory = async (id, { name, description }) => {
  const category = await Category.findByPk(id);
  if (!category) throw ApiError.notFound('Category not found');

  if (name && name !== category.name) {
    const existing = await Category.findOne({ where: { name } });
    if (existing) throw ApiError.conflict('A category with this name already exists');
    category.slug = slugify(name);
    category.name = name;
  }

  if (description !== undefined) category.description = description;
  await category.save();
  return category;
};

const deleteCategory = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) throw ApiError.notFound('Category not found');

  const bookCount = await Book.count({ where: { categoryId: id } });
  if (bookCount > 0) {
    throw ApiError.badRequest('Cannot delete a category that still has books assigned to it');
  }

  await category.destroy();
};

module.exports = { listCategories, createCategory, updateCategory, deleteCategory };
