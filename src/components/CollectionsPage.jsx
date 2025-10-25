import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { collectionsAPI, getBackendStatus } from '../services/api';
import Footer from './Footer';

const CollectionsPage = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [backendOnline, setBackendOnline] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState('All');
  const navigate = useNavigate();

  // Season data for filtering
  const seasons = ['All', 'Spring', 'Summer', 'Autumn', 'Winter', 'All Year'];

  // Fetch collections from backend
  const fetchCollections = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await collectionsAPI.getCollections();
      
      if (response.success) {
        setCollections(response.data || []);
        setBackendOnline(getBackendStatus());
      } else {
        throw new Error(response.message || 'Failed to fetch collections');
      }
    } catch (err) {
      console.error('Error fetching collections:', err);
      setError(err.message);
      setBackendOnline(false);
      
      // Fallback to mock data
      setCollections(getMockCollections());
    } finally {
      setLoading(false);
    }
  };

  // Mock data fallback
  const getMockCollections = () => [
    {
      _id: '1',
      name: 'Spring Blossom',
      description: 'Fresh floral scents that capture the essence of blooming gardens and new beginnings. Perfect for daytime elegance.',
      season: 'Spring',
      image: 'https://images.unsplash.com/photo-1615634260167-0462f36a5c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      featuredProducts: [],
      themeColor: '#EC4899',
      launchDate: new Date().toISOString()
    },
    {
      _id: '2',
      name: 'Summer Breeze',
      description: 'Light, citrusy fragrances that evoke sunny beaches and tropical vacations. Refreshing and energizing.',
      season: 'Summer',
      image: 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      featuredProducts: [],
      themeColor: '#06B6D4',
      launchDate: new Date().toISOString()
    },
    {
      _id: '3',
      name: 'Autumn Spice',
      description: 'Warm, spicy notes with hints of cinnamon, amber, and woods. Perfect for cozy evenings.',
      season: 'Autumn',
      image: 'https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      featuredProducts: [],
      themeColor: '#F59E0B',
      launchDate: new Date().toISOString()
    },
    {
      _id: '4',
      name: 'Winter Mystique',
      description: 'Deep, luxurious scents with notes of oud, leather, and vanilla. Mysterious and captivating.',
      season: 'Winter',
      image: 'https://images.unsplash.com/photo-1615634260167-0462f36a5c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      featuredProducts: [],
      themeColor: '#3B82F6',
      launchDate: new Date().toISOString()
    },
    {
      _id: '5',
      name: 'Timeless Elegance',
      description: 'Classic fragrances that transcend seasons. Sophisticated and always in style.',
      season: 'All Year',
      image: 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      featuredProducts: [],
      themeColor: '#8B5CF6',
      launchDate: new Date().toISOString()
    },
    {
      _id: '6',
      name: 'Oriental Dreams',
      description: 'Exotic blends with rich spices, resins, and floral notes. Mysterious and alluring.',
      season: 'All Year',
      image: 'https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      featuredProducts: [],
      themeColor: '#EF4444',
      launchDate: new Date().toISOString()
    }
  ];

  useEffect(() => {
    fetchCollections();
  }, []);

  // Filter collections by season
  const filteredCollections = selectedSeason === 'All' 
    ? collections 
    : collections.filter(collection => collection.season === selectedSeason);

  // Get season gradient
  const getSeasonGradient = (season) => {
    const gradients = {
      Spring: 'from-green-400 to-pink-400',
      Summer: 'from-blue-400 to-cyan-400',
      Autumn: 'from-orange-400 to-amber-400',
      Winter: 'from-blue-600 to-purple-600',
      'All Year': 'from-purple-500 to-pink-500'
    };
    return gradients[season] || 'from-purple-500 to-pink-500';
  };

  // Get season icon
  const getSeasonIcon = (season) => {
    const icons = {
      Spring: '🌸',
      Summer: '☀️',
      Autumn: '🍂',
      Winter: '❄️',
      'All Year': '🌟'
    };
    return icons[season] || '🎯';
  };

  // Handle collection click
  const handleCollectionClick = (collectionId) => {
    navigate(`/collections/${collectionId}`);
    // You can also navigate to shop with collection filter
    // navigate(`/shop?collection=${collectionId}`);
  };

  // Loading skeleton
  const CollectionSkeleton = () => (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden animate-pulse">
      <div className="h-64 bg-gradient-to-r from-gray-200 to-gray-300"></div>
      <div className="p-8 space-y-4">
        <div className="h-6 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-2/3"></div>
        <div className="flex justify-between items-center pt-4">
          <div className="h-8 bg-gray-300 rounded w-20"></div>
          <div className="h-10 bg-gray-300 rounded w-24"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Connection Status Banner */}
      {!backendOnline && (
        <div className="bg-yellow-500 text-white py-3 px-4 text-center">
          <div className="container mx-auto flex items-center justify-center gap-4">
            <span className="text-lg">⚠️</span>
            <div>
              <strong>Demo Mode</strong> - Using sample collections data.
            </div>
          </div>
        </div>
      )}

      <main className="pt-20">
        {/* Hero Section */}
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Our Collections
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover curated fragrance collections designed for every season and occasion. 
              Each collection tells a unique story through scent.
            </p>
            
            {/* Season Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {seasons.map(season => (
                <button
                  key={season}
                  onClick={() => setSelectedSeason(season)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                    selectedSeason === season
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-md backdrop-blur-sm'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {getSeasonIcon(season)}
                    {season}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Collections Grid */}
        <div className="container mx-auto px-4 py-12">
          {error && !loading && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl mb-8 text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl">⚠️</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              // Loading skeletons
              Array.from({ length: 6 }).map((_, index) => (
                <CollectionSkeleton key={index} />
              ))
            ) : filteredCollections.length === 0 ? (
              <div className="col-span-full text-center py-16">
                <div className="text-8xl mb-6">🔍</div>
                <h3 className="text-3xl font-semibold text-gray-600 mb-4">
                  No collections found
                </h3>
                <p className="text-gray-500 text-lg mb-6">
                  Try selecting a different season filter
                </p>
                <button
                  onClick={() => setSelectedSeason('All')}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Show All Collections
                </button>
              </div>
            ) : (
              filteredCollections.map((collection) => (
                <div
                  key={collection._id}
                  className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer border border-gray-100"
                  onClick={() => handleCollectionClick(collection._id)}
                >
                  {/* Collection Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    
                    {/* Season Badge */}
                    <div className="absolute top-6 left-6">
                      <span className={`px-4 py-2 rounded-full text-white font-semibold text-sm bg-gradient-to-r ${getSeasonGradient(collection.season)} shadow-lg flex items-center gap-2`}>
                        {getSeasonIcon(collection.season)}
                        {collection.season}
                      </span>
                    </div>

                    {/* View Collection Button */}
                    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 shadow-lg">
                        Explore Collection
                      </button>
                    </div>
                  </div>

                  {/* Collection Info */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-purple-600 transition-colors">
                      {collection.name}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">
                      {collection.description}
                    </p>

                    {/* Collection Stats */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-600">
                            {collection.featuredProducts?.length || 0}
                          </div>
                          <div className="text-xs text-gray-500">Products</div>
                        </div>
                      </div>
                      
                      <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-semibold hover:shadow-lg transition-all transform hover:scale-105">
                        Discover
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-4">
                  Can't Find Your Perfect Scent?
                </h2>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  Let our fragrance experts help you discover the perfect scent for your personality and style.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link
                    to="/shop"
                    className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                  >
                    Browse All Products
                  </Link>
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105"
                  >
                    Get Personalized Advice
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Connection Status Indicator */}
      <div className={`fixed bottom-4 right-4 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg ${
        backendOnline ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
      }`}>
        {backendOnline ? '🟢 Live Data' : '🟡 Demo Mode'}
      </div>
    </div>
  );
};

export default CollectionsPage;