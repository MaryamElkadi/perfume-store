// controllers/dashboardController.js
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments({ 
      createdAt: { 
        $gte: new Date(new Date().setHours(0, 0, 0, 0)) 
      } 
    });
    const totalRevenue = await Order.aggregate([
      { 
        $match: { 
          createdAt: { 
            $gte: new Date(new Date().setHours(0, 0, 0, 0)) 
          },
          status: { $ne: 'cancelled' }
        } 
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const totalCustomers = await User.countDocuments({ role: 'customer' });

    res.json({
      success: true,
      data: {
        totalProducts,
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalCustomers
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats'
    });
  }
};

export const getRecentOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching recent orders'
    });
  }
};

export const getTopProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ salesCount: -1 })
      .limit(4)
      .select('name salesCount price stockQuantity');

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching top products'
    });
  }
};