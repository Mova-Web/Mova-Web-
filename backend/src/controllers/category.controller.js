const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const categoryService = require('../services/category.service');

const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await categoryService.listCategories();
  new ApiResponse(200, categories, 'Categories retrieved successfully').send(res);
});

const createCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  new ApiResponse(201, category, 'Category created successfully').send(res);
});

const updateCategory = asyncHandler(async (req, res) => {
  const category = await categoryService.updateCategory(req.params.id, req.body);
  new ApiResponse(200, category, 'Category updated successfully').send(res);
});

const deleteCategory = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  new ApiResponse(200, null, 'Category deleted successfully').send(res);
});

module.exports = { getAllCategories, createCategory, updateCategory, deleteCategory };
