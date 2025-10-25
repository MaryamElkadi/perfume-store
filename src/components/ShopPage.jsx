import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsAPI, categoriesAPI, getBackendStatus } from '../services/api';

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    page: 1
  });
  const [pagination, setPagination] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [backendOnline, setBackendOnline] = useState(false);
  const navigate = useNavigate();

  // Fetch products
  const fetchProducts = async (filterParams = filters) => {
    try {
      setLoading(true);
      setError('');

      const cleanParams = Object.fromEntries(
        Object.entries(filterParams).filter(([_, value]) => value !== '')
      );

      console.log('Fetching products with params:', cleanParams);
      const response = await productsAPI.getProducts(cleanParams);
      
      if (response.success) {
        console.log('Products received:', response.data?.length);
        setProducts(response.data || []);
        setPagination(response.pagination || {});
        setBackendOnline(getBackendStatus());
      } else {
        throw new Error(response.message || 'Failed to fetch products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
      setBackendOnline(false);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getCategories();
      if (response.success) {
        // Add "All Categories" option and format the categories
        const allCategories = [
          { name: 'All Categories', _id: 'all' },
          ...response.data
        ];
        setCategories(allCategories);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
      // Set default categories if API fails
      setCategories([
        { name: 'All Categories', _id: 'all' },
        { name: 'Floral', _id: 'floral' },
        { name: 'Woody', _id: 'woody' }, 
        { name: 'Citrus', _id: 'citrus' },
        { name: 'Oriental', _id: 'oriental' },
        { name: 'Fresh', _id: 'fresh' },
        { name: 'Spicy', _id: 'spicy' },
        { name: 'Aquatic', _id: 'aquatic' }
      ]);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Handle filter changes
  const handleFilterChange = (key, value) => {
    const newFilters = { 
      ...filters, 
      [key]: value,
      ...(key !== 'page' ? { page: 1 } : {}) // Reset to page 1 when filters change
    };
    setFilters(newFilters);
    fetchProducts(newFilters);
  };

  // Handle product click
  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  // Add to cart function
  const addToCart = (product) => {
    // Get existing cart from localStorage or initialize empty array
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if product already exists in cart
    const existingItemIndex = existingCart.findIndex(item => item._id === product._id);
    
    if (existingItemIndex > -1) {
      // Update quantity if product exists
      existingCart[existingItemIndex].quantity += 1;
    } else {
      // Add new product to cart
      existingCart.push({
        ...product,
        quantity: 1
      });
    }
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(existingCart));
    
    showNotification(`🎉 ${product.name} added to cart!`, 'success');
    
    // You can also dispatch a cart update event if you're using context or state management
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Quick view add to cart
  const handleQuickAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
  };

  // Show notification
  const showNotification = (message, type = 'info') => {
    // Create a custom notification
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300 ${
      type === 'success' ? 'bg-green-500 text-white' :
      type === 'error' ? 'bg-red-500 text-white' :
      'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 3000);
  };

  // Clear all filters
  const clearFilters = () => {
    const resetFilters = {
      category: '',
      search: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
      page: 1
    };
    setFilters(resetFilters);
    fetchProducts(resetFilters);
  };

  // Handle image error
  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
  };

  // Loading skeleton
  const ProductSkeleton = () => (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
      <div className="h-64 bg-gradient-to-r from-gray-200 to-gray-300"></div>
      <div className="p-6 space-y-3">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        <div className="h-6 bg-gray-300 rounded w-1/3"></div>
        <div className="flex gap-2">
          <div className="h-6 bg-gray-300 rounded w-16"></div>
          <div className="h-6 bg-gray-300 rounded w-16"></div>
        </div>
      </div>
    </div>
  );

  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  // Get full image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) {
      return 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    }
    
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    
    // For local assets, prepend the backend URL
    return `http://localhost:5000${imagePath}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* Connection Status Banner */}
      {!backendOnline && (
        <div className="bg-yellow-500 text-white py-3 px-4 text-center">
          <div className="container mx-auto flex items-center justify-center gap-4">
            <span className="text-lg">⚠️</span>
            <div>
              <strong>Demo Mode</strong> - Using sample data. 
              <span className="text-yellow-100 ml-2">
                The app is fully functional with beautiful mock products!
              </span>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="bg-white text-yellow-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-yellow-50 transition-colors"
            >
              Retry Connection
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Your Scent
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto">
            Explore our curated collection of premium fragrances for every occasion
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search fragrances, brands, notes..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="w-full px-6 py-4 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <span className="text-2xl">🔍</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Filters Section */}
        <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
          <div className="flex flex-wrap gap-4">
            {/* Category Filter */}
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="px-4 py-3 rounded-full bg-white/80 backdrop-blur-md border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
            >
              {categories.map(category => (
                <option key={category._id} value={category.name === 'All Categories' ? '' : category.name}>
                  {category.name}
                </option>
              ))}
            </select>

            {/* Price Range */}
            <div className="flex gap-2 items-center bg-white/80 backdrop-blur-md px-4 py-3 rounded-full border border-purple-200 shadow-sm">
              <span className="text-sm text-gray-600 whitespace-nowrap">Price:</span>
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="w-20 bg-transparent focus:outline-none border-none focus:ring-0"
              />
              <span className="text-gray-400">-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="w-20 bg-transparent focus:outline-none border-none focus:ring-0"
              />
            </div>

            {/* Sort Options */}
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="px-4 py-3 rounded-full bg-white/80 backdrop-blur-md border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
            >
              <option value="createdAt">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
              <option value="rating">Rating</option>
              <option value="salesCount">Popular</option>
              <option value="name">Name: A-Z</option>
            </select>

            {/* Clear Filters */}
            {(filters.category || filters.search || filters.minPrice || filters.maxPrice) && (
              <button
                onClick={clearFilters}
                className="px-4 py-3 rounded-full bg-gray-500 text-white hover:bg-gray-600 transition-colors text-sm shadow-sm"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Results Count */}
          <div className="text-gray-600 text-sm">
            {loading ? 'Loading...' : (
              pagination.totalProducts ? 
                `Showing ${products.length} of ${pagination.totalProducts} products` :
                `Showing ${products.length} products`
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            <div className="flex items-center">
              <span className="text-lg mr-2">⚠️</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {loading ? (
            Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          ) : products.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <div className="text-6xl mb-4">🌸</div>
              <h3 className="text-2xl font-semibold text-gray-600 mb-2">
                No products found
              </h3>
              <p className="text-gray-500 mb-4">
                Try adjusting your filters or search terms
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors shadow-lg"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product._id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer border border-gray-100"
                onClick={() => handleProductClick(product)}
              >
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={getImageUrl(product.images && product.images[0])}
                    alt={product.name}
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay with quick actions */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button
                      onClick={(e) => handleQuickAddToCart(e, product)}
                      className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-purple-600 hover:text-white shadow-lg"
                    >
                      Add to Cart
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isFeatured && (
                      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                        Featured
                      </div>
                    )}
                    {product.originalPrice > product.price && (
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                        Sale
                      </div>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-purple-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    {product.size && (
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded flex-shrink-0 ml-2">
                        {product.size}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Brand */}
                  <div className="mb-3">
                    <span className="text-sm text-purple-600 font-medium bg-purple-50 px-2 py-1 rounded">
                      {product.brand}
                    </span>
                  </div>

                  {/* Category */}
                  {product.category && (
                    <div className="mb-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {product.category.name}
                      </span>
                    </div>
                  )}

                  {/* Price and Rating */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-purple-600">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-sm text-gray-600">
                        {product.rating?.toFixed(1) || '0.0'} 
                        {product.reviewCount > 0 && ` (${product.reviewCount})`}
                      </span>
                    </div>
                  </div>

                  {/* Stock Status */}
                  <div className="mt-3">
                    {product.inStock ? (
                      <div className="flex items-center gap-2 text-green-600 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        In Stock
                        {product.stockQuantity > 0 && ` (${product.stockQuantity} left)`}
                      </div>
                    ) : (
                      <div className="text-red-500 text-sm">Out of Stock</div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex justify-center mt-12">
            <div className="flex gap-2">
              <button
                onClick={() => handleFilterChange('page', pagination.currentPage - 1)}
                disabled={!pagination.hasPrev}
                className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-purple-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 transition-colors"
              >
                ← Previous
              </button>
              
              <span className="px-4 py-2 text-gray-600">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              
              <button
                onClick={() => handleFilterChange('page', pagination.currentPage + 1)}
                disabled={!pagination.hasNext}
                className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-purple-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50 transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-8 p-8">
              {/* Product Images */}
              <div>
                <img
                  src={getImageUrl(selectedProduct.images && selectedProduct.images[0])}
                  alt={selectedProduct.name}
                  onError={handleImageError}
                  className="w-full h-80 object-cover rounded-2xl mb-4 shadow-lg"
                />
                {selectedProduct.images && selectedProduct.images.length > 1 && (
                  <div className="grid grid-cols-3 gap-2">
                    {selectedProduct.images.slice(0, 3).map((image, index) => (
                      <img
                        key={index}
                        src={getImageUrl(image)}
                        alt={`${selectedProduct.name} ${index + 1}`}
                        onError={handleImageError}
                        className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity border-2 border-transparent hover:border-purple-500"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                      {selectedProduct.name}
                    </h2>
                    <p className="text-purple-600 font-semibold text-lg">
                      {selectedProduct.brand}
                    </p>
                    {selectedProduct.category && (
                      <p className="text-gray-500 text-sm mt-1">
                        Category: {selectedProduct.category.name}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl bg-gray-100 hover:bg-gray-200 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Fragrance Notes */}
                {selectedProduct.fragranceNotes && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-gray-800">Fragrance Notes:</h4>
                    <div className="space-y-2">
                      {selectedProduct.fragranceNotes.topNotes && selectedProduct.fragranceNotes.topNotes.length > 0 && (
                        <div>
                          <span className="text-sm text-gray-500 font-medium">Top Notes: </span>
                          <span className="text-gray-700">
                            {selectedProduct.fragranceNotes.topNotes.join(', ')}
                          </span>
                        </div>
                      )}
                      {selectedProduct.fragranceNotes.middleNotes && selectedProduct.fragranceNotes.middleNotes.length > 0 && (
                        <div>
                          <span className="text-sm text-gray-500 font-medium">Middle Notes: </span>
                          <span className="text-gray-700">
                            {selectedProduct.fragranceNotes.middleNotes.join(', ')}
                          </span>
                        </div>
                      )}
                      {selectedProduct.fragranceNotes.baseNotes && selectedProduct.fragranceNotes.baseNotes.length > 0 && (
                        <div>
                          <span className="text-sm text-gray-500 font-medium">Base Notes: </span>
                          <span className="text-gray-700">
                            {selectedProduct.fragranceNotes.baseNotes.join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="text-3xl font-bold text-purple-600">
                    {formatPrice(selectedProduct.price)}
                    {selectedProduct.originalPrice > selectedProduct.price && (
                      <span className="text-lg text-gray-500 line-through ml-2">
                        {formatPrice(selectedProduct.originalPrice)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(selectedProduct)}
                    disabled={!selectedProduct.inStock}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                  >
                    {selectedProduct.inStock ? 'Add to Cart 🛒' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connection Status Indicator */}
      <div className={`fixed bottom-4 right-4 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg ${
        backendOnline ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
      }`}>
        {backendOnline ? '🟢 Backend Connected' : '🟡 Demo Mode'}
      </div>
    </div>
  );
};

export default ShopPage;