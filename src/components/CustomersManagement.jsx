import React, { useState, useEffect } from 'react';

const CustomersManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/customers');
      const data = await response.json();
      
      if (data.success) {
        setCustomers(data.data);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
      // Fallback to mock data
      setCustomers([
        {
          _id: '1',
          name: 'Sarah Johnson',
          email: 'sarah@email.com',
          phone: '+1 (555) 123-4567',
          joinDate: new Date('2023-01-15'),
          totalOrders: 12,
          totalSpent: 1560.50,
          status: 'active'
        },
        {
          _id: '2',
          name: 'Michael Thompson',
          email: 'michael@email.com',
          phone: '+1 (555) 234-5678',
          joinDate: new Date('2023-03-22'),
          totalOrders: 8,
          totalSpent: 890.75,
          status: 'active'
        },
        {
          _id: '3',
          name: 'Emily Roberts',
          email: 'emily@email.com',
          phone: '+1 (555) 345-6789',
          joinDate: new Date('2023-06-10'),
          totalOrders: 5,
          totalSpent: 450.25,
          status: 'inactive'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-gray-200 h-20 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customers Management</h1>
          <p className="text-gray-600 mt-1">Manage your customer relationships</p>
        </div>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <div
            key={customer._id}
            className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                  {customer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                  <p className="text-gray-600 text-sm">{customer.email}</p>
                  <p className="text-gray-500 text-xs">{customer.phone}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${
                customer.status === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {customer.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{customer.totalOrders}</div>
                <div className="text-xs text-gray-500">Orders</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">{formatCurrency(customer.totalSpent)}</div>
                <div className="text-xs text-gray-500">Total Spent</div>
              </div>
            </div>
            
            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-500">
                Joined {formatDate(customer.joinDate)}
              </span>
              <div className="flex space-x-2">
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                  View
                </button>
                <button className="text-pink-600 hover:text-pink-700 text-sm font-medium">
                  Message
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
          <div className="text-2xl font-bold">{customers.length}</div>
          <div className="text-sm opacity-90">Total Customers</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {customers.filter(c => c.status === 'active').length}
          </div>
          <div className="text-sm text-gray-600">Active Customers</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {customers.reduce((sum, customer) => sum + customer.totalOrders, 0)}
          </div>
          <div className="text-sm text-gray-600">Total Orders</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="text-2xl font-bold text-gray-900">
            {formatCurrency(customers.reduce((sum, customer) => sum + customer.totalSpent, 0))}
          </div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </div>
      </div>
    </div>
  );
};

export default CustomersManagement;