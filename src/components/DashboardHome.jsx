import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('today');
  const navigate = useNavigate();

  // Fetch dashboard data from backend
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Simulate API calls - replace with your actual endpoints
        const [statsResponse, ordersResponse, productsResponse] = await Promise.all([
          fetch('/api/dashboard/stats').then(res => res.json()),
          fetch('/api/dashboard/recent-orders').then(res => res.json()),
          fetch('/api/dashboard/top-products').then(res => res.json())
        ]);

        if (statsResponse.success) {
          setStats(statsResponse.data);
        }

        if (ordersResponse.success) {
          setRecentOrders(ordersResponse.data);
        }

        if (productsResponse.success) {
          setTopProducts(productsResponse.data);
        }

      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Fallback to mock data
        setMockData();
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [timeRange]);

  // Mock data fallback
  const setMockData = () => {
    setStats({
      totalProducts: 152,
      totalOrders: 24,
      totalRevenue: 3842,
      totalCustomers: 89
    });

    setRecentOrders([
      { 
        _id: '1', 
        orderNumber: 'ORD-7842', 
        customer: { name: 'Sarah Johnson', email: 'sarah@email.com' }, 
        createdAt: new Date('2023-11-15'), 
        totalAmount: 156.00, 
        status: 'shipped',
        items: [
          { product: 'Midnight Rose', quantity: 1, price: 89.99 },
          { product: 'Ocean Breeze', quantity: 1, price: 66.01 }
        ]
      },
      { 
        _id: '2', 
        orderNumber: 'ORD-7841', 
        customer: { name: 'Michael Thompson', email: 'michael@email.com' }, 
        createdAt: new Date('2023-11-14'), 
        totalAmount: 89.99, 
        status: 'processing',
        items: [
          { product: 'Citrus Bloom', quantity: 1, price: 89.99 }
        ]
      },
      { 
        _id: '3', 
        orderNumber: 'ORD-7840', 
        customer: { name: 'Emily Roberts', email: 'emily@email.com' }, 
        createdAt: new Date('2023-11-14'), 
        totalAmount: 245.50, 
        status: 'delivered',
        items: [
          { product: 'Oriental Nights', quantity: 2, price: 245.50 }
        ]
      }
    ]);

    setTopProducts([
      { _id: '1', name: 'Midnight Rose', sales: 45, revenue: 4049.55, stock: 15 },
      { _id: '2', name: 'Ocean Breeze', sales: 32, revenue: 2559.68, stock: 8 },
      { _id: '3', name: 'Oriental Nights', sales: 29, revenue: 3479.71, stock: 12 },
      { _id: '4', name: 'Woody Elegance', sales: 25, revenue: 2374.75, stock: 6 }
    ]);
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get status color - updated to pink/purple theme
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-pink-100 text-pink-800',
      processing: 'bg-purple-100 text-purple-800',
      shipped: 'bg-gradient-to-r from-pink-100 to-purple-100 text-purple-800',
      delivered: 'bg-pink-50 text-pink-700',
      cancelled: 'bg-purple-50 text-purple-700'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // Handle generate report
  const handleGenerateReport = () => {
    // Simulate report generation
    alert(`Generating report for ${timeRange}...`);
    // In real implementation, this would download a PDF or open a detailed report
  };

  // Handle view order details
  const handleViewOrder = (orderId) => {
    navigate(`/dashboard/orders/${orderId}`);
  };

  // Handle view product details
  const handleViewProduct = (productId) => {
    navigate(`/dashboard/products/${productId}`);
  };

  // Stats cards with icons and trends - updated to pink/purple theme
  const statCards = [
    {
      label: 'Total Products',
      value: stats.totalProducts,
      change: '+12%',
      icon: '📦',
      color: 'from-purple-500 to-pink-500',
      description: 'Active products in catalog',
      link: '/dashboard/products'
    },
    {
      label: 'New Orders',
      value: stats.totalOrders,
      change: '+5%',
      icon: '🛒',
      color: 'from-pink-500 to-purple-500',
      description: 'Orders today',
      link: '/dashboard/orders'
    },
    {
      label: 'Revenue Today',
      value: formatCurrency(stats.totalRevenue),
      change: '+8%',
      icon: '💰',
      color: 'from-purple-600 to-pink-600',
      description: 'Total revenue generated',
      link: '/dashboard/analytics'
    },
    {
      label: 'Customer Satisfaction',
      value: `${stats.totalCustomers}%`,
      change: '+2%',
      icon: '⭐',
      color: 'from-pink-600 to-purple-600',
      description: 'Based on recent reviews',
      link: '/dashboard/customers'
    }
  ];

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-200 h-32 rounded-lg"></div>
            ))}
          </div>
          <div className="bg-gray-200 h-96 rounded-lg mb-6"></div>
          <div className="bg-gray-200 h-64 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your store today.</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
          <button 
            onClick={handleGenerateReport}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 font-medium shadow-lg"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Link 
            key={index} 
            to={stat.link}
            className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-white text-xl`}>
                {stat.icon}
              </div>
              <span className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full font-medium">
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-gray-500 text-xs">{stat.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Recent Orders</h2>
            <Link 
              to="/dashboard/orders" 
              className="text-purple-600 hover:text-purple-700 font-medium text-sm hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                        <div className="text-sm text-gray-500">{formatDate(order.createdAt)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{order.customer.name}</div>
                        <div className="text-sm text-gray-500">{order.customer.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button 
                        onClick={() => handleViewOrder(order._id)}
                        className="text-purple-600 hover:text-purple-700 font-medium hover:underline"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Top Products</h2>
            <Link 
              to="/dashboard/products" 
              className="text-purple-600 hover:text-purple-700 font-medium text-sm hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="p-6 space-y-4">
            {topProducts.map((product, index) => (
              <div 
                key={product._id} 
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => handleViewProduct(product._id)}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.sales} sales</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{formatCurrency(product.revenue)}</div>
                  <div className={`text-xs ${product.stock < 10 ? 'text-pink-600' : 'text-purple-600'}`}>
                    {product.stock} in stock
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
    
    </div>
  );
};

export default DashboardHome;