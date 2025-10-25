import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation items with routes
  const navItems = [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'shop', label: 'Shop', path: '/shop' },
    { id: 'collections', label: 'Collections', path: '/collections' },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'contact', label: 'Contact', path: '/contact' }
  ];

  // Check if current path matches nav item
  const isActivePath = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Handle action buttons
  const handleSearchClick = () => {
    console.log('Search clicked');
  };

  const handleProfileClick = () => {
    console.log('Profile clicked');
    alert('Profile/Login functionality would open here');
  };

  const handleCartClick = () => {
    console.log('Cart clicked');
    alert('Cart would open here');
  };

  return (
    <header className={`w-full z-40 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-xl py-2 sticky top-0' 
        : 'bg-gradient-to-r from-purple-600 to-pink-500 py-4'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/"
            className={`text-2xl font-bold transition-all duration-500 hover:scale-105 cursor-pointer ${
              isScrolled ? 'text-purple-600' : 'text-white'
            }`}
          >
            The Perfumery
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={`font-medium transition-all duration-300 hover:scale-110 relative ${
                  isScrolled 
                    ? isActivePath(item.path)
                      ? 'text-pink-500 font-semibold'
                      : 'text-gray-700 hover:text-pink-500'
                    : isActivePath(item.path)
                    ? 'text-pink-200 font-semibold'
                    : 'text-white hover:text-pink-200'
                }`}
              >
                {item.label}
                {isActivePath(item.path) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-pink-500 rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden text-2xl transition-transform duration-300 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            } ${isMobileMenuOpen ? 'rotate-90' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
          
          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={handleSearchClick}
              className={`transition-all duration-300 hover:scale-110 ${
                isScrolled ? 'text-gray-700 hover:text-pink-500' : 'text-white hover:text-pink-200'
              }`}
              aria-label="Search"
            >
              🔍
            </button>
            <button 
              onClick={handleProfileClick}
              className={`transition-all duration-300 hover:scale-110 ${
                isScrolled ? 'text-gray-700 hover:text-pink-500' : 'text-white hover:text-pink-200'
              }`}
              aria-label="Profile"
            >
              👤
            </button>
            <button 
              onClick={handleCartClick}
              className={`transition-all duration-300 hover:scale-110 relative ${
                isScrolled ? 'text-gray-700 hover:text-pink-500' : 'text-white hover:text-pink-200'
              }`}
              aria-label="Shopping cart"
            >
              🛒
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 bg-white/95 backdrop-blur-md rounded-lg p-4 animate-fadeIn shadow-lg">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-left py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActivePath(item.path)
                      ? 'bg-pink-500 text-white font-semibold'
                      : 'text-gray-700 hover:bg-pink-50 hover:text-pink-500'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Action Buttons */}
              <div className="flex justify-between pt-3 border-t border-gray-200 mt-2">
                <button 
                  onClick={handleSearchClick}
                  className="flex-1 text-center py-2 text-gray-600 hover:text-pink-500 transition-colors"
                >
                  🔍 Search
                </button>
                <button 
                  onClick={handleProfileClick}
                  className="flex-1 text-center py-2 text-gray-600 hover:text-pink-500 transition-colors"
                >
                  👤 Account
                </button>
                <button 
                  onClick={handleCartClick}
                  className="flex-1 text-center py-2 text-gray-600 hover:text-pink-500 transition-colors relative"
                >
                  🛒 Cart
                  <span className="absolute -top-1 -right-2 bg-pink-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    0
                  </span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;