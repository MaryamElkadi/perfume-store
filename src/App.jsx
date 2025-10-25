import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Website from './components/Website';
import Dashboard from './components/Dashboard';
import ShopPage from './components/ShopPage';
import CollectionsPage from './components/CollectionsPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

function App() {
  const [currentView, setCurrentView] = useState('website');

  return (
    <Router>
      <div className="App">
        {currentView === 'website' && <Header />}
        
        <div className="flex space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-b">
          <button 
            onClick={() => {
              setCurrentView('website');
              window.history.pushState({}, '', '/');
            }}
            className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
              currentView === 'website' 
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            🌸 View Website
          </button>
          <button 
            onClick={() => {
              setCurrentView('dashboard');
              window.history.pushState({}, '', '/dashboard');
            }}
            className={`px-4 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ${
              currentView === 'dashboard' 
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
            }`}
          >
            📊 View Dashboard
          </button>
        </div>
        
        <Routes>
          {/* Website Routes */}
          <Route path="/" element={currentView === 'website' ? <Website /> : <Dashboard />} />
          <Route path="/shop" element={currentView === 'website' ? <ShopPage /> : <Dashboard />} />
          <Route path="/collections" element={currentView === 'website' ? <CollectionsPage /> : <Dashboard />} />
          <Route path="/about" element={currentView === 'website' ? <AboutPage /> : <Dashboard />} />
          <Route path="/contact" element={currentView === 'website' ? <ContactPage /> : <Dashboard />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/products/:id" element={<Dashboard />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;