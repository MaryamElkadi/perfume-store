// components/Dashboard.js
import React, { useState } from 'react';
import DashboardSidebar from './DashboardSidebar';
import DashboardMain from './DashboardMain';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-50">
      <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <DashboardMain activeTab={activeTab} />
    </div>
  );
};

export default Dashboard;