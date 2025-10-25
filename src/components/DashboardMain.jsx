import React from 'react';
import DashboardHome from './DashboardHome';
import ProductsManagement from './ProductsManagement';
import CategoriesManagement from './CategoriesManagement';
import OrdersManagement from './OrdersManagement';
import CustomersManagement from './CustomersManagement';
import ContentManagement from './ContentManagement';
import SettingsManagement from './SettingsManagement';

const DashboardMain = ({ activeTab }) => {
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardHome />;
      case 'products':
        return <ProductsManagement />;
      case 'categories':
        return <CategoriesManagement />;
      case 'orders':
        return <OrdersManagement />;
      case 'customers':
        return <CustomersManagement />;
      case 'content':
        return <ContentManagement />;
      case 'settings':
        return <SettingsManagement />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 capitalize">
            {activeTab === 'dashboard' ? 'Dashboard Overview' : activeTab.replace('-', ' ')}
          </h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, Admin</span>
            <button className="text-gray-600 hover:text-purple-600 transition-colors">Logout</button>
          </div>
        </div>
      </div>
      {renderContent()}
    </div>
  );
};

export default DashboardMain;