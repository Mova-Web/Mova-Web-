const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
const dashboardService = require('../services/dashboard.service');

const getStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getStats();
  new ApiResponse(200, stats, 'Dashboard statistics retrieved successfully').send(res);
});

const getSalesTrend = asyncHandler(async (req, res) => {
  const days = parseInt(req.query.days, 10) || 14;
  const trend = await dashboardService.getSalesTrend(days);
  new ApiResponse(200, trend, 'Sales trend retrieved successfully').send(res);
});

module.exports = { getStats, getSalesTrend };
