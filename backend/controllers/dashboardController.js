const User = require('../models/User');
const { Product, Category } = require('../models/Product');
const Order = require('../models/Order');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    const totalUsers = await User.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalCategories = await Category.countDocuments({});
    const totalOrders = await Order.countDocuments({});

    const ordersByStatus = await Order.aggregate([
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);

    // Calculate total revenue from Confirmed and Delivered orders
    const revenueStat = await Order.aggregate([
        {
            $match: {
                status: { $in: ['Confirmed', 'Delivered'] }
            }
        },
        {
            $group: {
                _id: null,
                totalRevenue: { $sum: '$totalPrice' }
            }
        }
    ]);

    const totalRevenue = revenueStat.length > 0 ? revenueStat[0].totalRevenue : 0;

    // Get sales trend for the last 7 days
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);

    const salesTrend = await Order.aggregate([
        {
            $match: {
                createdAt: { $gte: last7Days },
                status: { $in: ['Confirmed', 'Delivered'] }
            }
        },
        {
            $group: {
                _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                revenue: { $sum: "$totalPrice" },
                count: { $sum: 1 }
            }
        },
        { $sort: { _id: 1 } }
    ]);

    res.json({
        totalUsers,
        totalProducts,
        totalCategories,
        totalOrders,
        totalRevenue,
        ordersByStatus,
        salesTrend
    });
};

module.exports = { getDashboardStats };
