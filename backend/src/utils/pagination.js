/** Normalizes page/limit query params and returns Sequelize offset/limit + meta builder */
const getPagination = (query, defaultLimit = 12, maxLimit = 100) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(query.limit, 10) || defaultLimit, 1), maxLimit);
  const offset = (page - 1) * limit;
  return { page, limit, offset };
};

const buildMeta = (count, page, limit) => ({
  total: count,
  page,
  limit,
  totalPages: Math.ceil(count / limit) || 1,
});

module.exports = { getPagination, buildMeta };
