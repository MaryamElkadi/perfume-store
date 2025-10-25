import React from 'react';

const DashboardSidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Products', icon: '🛍️' },
    { id: 'categories', label: 'Categories', icon: '📁' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'content', label: 'Content', icon: '📝' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-pink-600 text-white shadow-2xl">
      <div className="p-6 border-b border-purple-500/30">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
          Essence Dashboard
        </h2>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 ${
                  activeTab === item.id
                    ? 'bg-white/20 backdrop-blur-md shadow-lg border border-white/20'
                    : 'text-purple-100 hover:bg-white/10 hover:border-white/10 border border-transparent'
                }`}
              >
                <span className="text-lg filter drop-shadow-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default DashboardSidebar;