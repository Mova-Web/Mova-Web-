const path = require('path');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const bookService = require('../services/book.service');
const env = require('../config/env');

const buildImageUrl = (req, filename) => `${req.protocol}://${req.get('host')}/${env.upload.dir}/${filename}`;

const getAllBooks = asyncHandler(async (req, res) => {
  const { books, meta } = await bookService.listBooks(req.query);
  new ApiResponse(200, books, 'Books retrieved successfully', meta).send(res);
});

const getBook = asyncHandler(async (req, res) => {
  const { idOrSlug } = req.params;
  const book = /^\d+$/.test(idOrSlug)
    ? await bookService.getBookById(idOrSlug)
    : await bookService.getBookBySlug(idOrSlug);
  new ApiResponse(200, book, 'Book retrieved successfully').send(res);
});

const createBook = asyncHandler(async (req, res) => {
  const imagePath = req.file ? buildImageUrl(req, req.file.filename) : undefined;
  const book = await bookService.createBook(req.body, imagePath);
  new ApiResponse(201, book, 'Book created successfully').send(res);
});

const updateBook = asyncHandler(async (req, res) => {
  const imagePath = req.file ? buildImageUrl(req, req.file.filename) : undefined;
  const book = await bookService.updateBook(req.params.id, req.body, imagePath);
  new ApiResponse(200, book, 'Book updated successfully').send(res);
});

const deleteBook = asyncHandler(async (req, res) => {
  await bookService.deleteBook(req.params.id);
  new ApiResponse(200, null, 'Book deleted successfully').send(res);
});

const adjustStock = asyncHandler(async (req, res) => {
  const { delta } = req.body;
  const book = await bookService.adjustStock(req.params.id, parseInt(delta, 10));
  new ApiResponse(200, book, 'Stock updated successfully').send(res);
});

module.exports = { getAllBooks, getBook, createBook, updateBook, deleteBook, adjustStock };
