const Item = require('../models/Item');

/**
 * GET /api/dashboard
 * Return aggregated item report statistics.
 */
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalReports, lostItems, foundItems, openReports, returnedItems] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ reportType: 'Lost' }),
        Item.countDocuments({ reportType: 'Found' }),
        Item.countDocuments({ status: 'Open' }),
        Item.countDocuments({ status: 'Returned' }),
      ]);

    return res.status(200).json({
      totalReports,
      lostItems,
      foundItems,
      openReports,
      returnedItems,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboardStats,
};
