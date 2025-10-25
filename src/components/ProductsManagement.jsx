import React, { useState, useEffect } from 'react';

// Import local images from src/assets
import midnightRose from '../assets/midnight-rose.jpg';
import oceanBreeze from '../assets/ocean-breeze.jpg';
import velvetAmber from '../assets/velvet-amber.jpg';
import citrusBloom from '../assets/citrus-bloom.jpg';
import floralCategory from '../assets/floral.jpg';
import woodyCategory from '../assets/woody.jpg';
import freshCategory from '../assets/fresh.jpg';
import orientalCategory from '../assets/orianetl.jpg';

const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'

  // Map product names to local images
  const productImages = {
    'Midnight Rose': midnightRose,
    'Ocean Breeze': oceanBreeze,
    'Velvet Amber': velvetAmber,
    'Citrus Bloom': citrusBloom
  };

  // Map category names to local images
  const categoryImages = {
    'Floral': floralCategory,
    'Woody': woodyCategory,
    'Fresh': freshCategory,
    'Oriental': orientalCategory
  };

  // Fallback placeholder image
  const placeholderImage = 'https://via.placeholder.com/300x300/cccccc/969696?text=No+Image';

  const getProductImage = (productName) => {
    return productImages[productName] || placeholderImage;
  };

  const getCategoryImage = (categoryName) => {
    return categoryImages[categoryName] || placeholderImage;
  };

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/products');
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        
        const data = await response.json();
        
        if (data.success) {
          // Enhance products with local images
          const enhancedProducts = data.data.map(product => ({
            ...product,
            localImage: getProductImage(product.name),
            categoryImage: getCategoryImage(product.category?.name)
          }));
          setProducts(enhancedProducts);
        } else {
          throw new Error(data.message || 'Failed to fetch products');
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
        // Fallback to mock data with local images
        setProducts([
          { 
            _id: '1', 
            name: 'Midnight Rose', 
            price: 89.99, 
            brand: 'Luxuria',
            category: { name: 'Floral' }, 
            stockQuantity: 45, 
            inStock: true,
            size: '100ml',
            isFeatured: true,
            description: 'A captivating blend of dark roses, black currant, and musk',
            localImage: midnightRose,
            categoryImage: floralCategory
          },
          { 
            _id: '2', 
            name: 'Ocean Breeze', 
            price: 79.99, 
            brand: 'Aqua Essence',
            category: { name: 'Fresh' }, 
            stockQuantity: 32, 
            inStock: true,
            size: '100ml',
            isFeatured: true,
            description: 'Fresh aquatic scent with sea salt, bergamot, and white musk',
            localImage: oceanBreeze,
            categoryImage: freshCategory
          },
          { 
            _id: '3', 
            name: 'Velvet Amber', 
            price: 99.99, 
            brand: 'Royal Scents',
            category: { name: 'Oriental' }, 
            stockQuantity: 18, 
            inStock: true,
            size: '100ml',
            isFeatured: true,
            description: 'Warm and sensual amber with hints of vanilla and spice',
            localImage: velvetAmber,
            categoryImage: orientalCategory
          },
          { 
            _id: '4', 
            name: 'Citrus Bloom', 
            price: 69.99, 
            brand: 'Fresh & Co',
            category: { name: 'Fresh' }, 
            stockQuantity: 0, 
            inStock: false,
            size: '100ml',
            isFeatured: false,
            description: 'Bright and energetic citrus notes blended with delicate white flowers',
            localImage: citrusBloom,
            categoryImage: freshCategory
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || 
                           product.category?.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter dropdown
  const categories = ['All Categories', ...new Set(products.map(p => p.category?.name).filter(Boolean))];

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        console.log('Deleting product:', productId);
        setProducts(products.filter(p => p._id !== productId));
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
      }
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Products Management</h1>
          <div className="w-32 h-10 bg-gray-200 rounded-lg animate-pulse"></div>
        </div>
        
        {/* Loading skeleton for cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white rounded-2xl shadow-lg border animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-2xl"></div>
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Products Management</h1>
          <p className="text-gray-600 mt-1">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            {error && <span className="text-amber-600 ml-2">(Using local images)</span>}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          {/* View Mode Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-4 py-2 rounded-md transition-all duration-200 ${
                viewMode === 'cards' 
                  ? 'bg-white text-amber-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🖼️ Cards
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-md transition-all duration-200 ${
                viewMode === 'table' 
                  ? 'bg-white text-amber-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              📊 Table
            </button>
          </div>
          
          <button className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
            + Add New Product
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-md border overflow-hidden mb-6">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              {viewMode === 'cards' ? 'Product Cards' : 'Product Table'}
            </h2>
            <div className="flex space-x-4">
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent w-64"
              />
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Cards View */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product._id}
              className="bg-white rounded-2xl shadow-lg border hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.localImage} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay with category */}
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-black/70 text-white backdrop-blur-sm">
                    {product.category?.name}
                  </span>
                </div>
                
                {/* Featured Badge */}
                {product.isFeatured && (
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500 text-white">
                      ⭐ Featured
                    </span>
                  </div>
                )}
                
                {/* Stock Status */}
                <div className="absolute bottom-3 left-3">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                    product.inStock && product.stockQuantity > 0
                      ? 'bg-green-500 text-white'
                      : 'bg-red-500 text-white'
                  }`}>
                    {product.inStock && product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-800 truncate">{product.name}</h3>
                  <span className="text-lg font-bold text-amber-600">${product.price}</span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500 font-medium">{product.brand}</span>
                  <span className="text-sm text-gray-500">{product.size}</span>
                </div>

                {/* Stock Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Stock: {product.stockQuantity}</span>
                    <span>Max: 50</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        product.stockQuantity > 20 ? 'bg-green-500' : 
                        product.stockQuantity > 10 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min((product.stockQuantity / 50) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-amber-50 hover:bg-amber-100 text-amber-600 hover:text-amber-700 px-3 py-2 rounded-lg font-medium transition-colors duration-200 text-sm">
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(product._id)}
                    className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 px-3 py-2 rounded-lg font-medium transition-colors duration-200 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-lg shadow-md border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Brand</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-12 w-12 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden border">
                          <img 
                            src={product.localImage} 
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-semibold text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-500">{product.size}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {product.brand || 'Unknown Brand'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-6 w-6 bg-gray-200 rounded-full overflow-hidden mr-2 border">
                          <img 
                            src={product.categoryImage} 
                            alt={product.category?.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          {product.category?.name || 'Uncategorized'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">${product.price}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{product.stockQuantity}</div>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            product.stockQuantity > 20 ? 'bg-green-500' : 
                            product.stockQuantity > 10 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min((product.stockQuantity / 50) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        product.inStock && product.stockQuantity > 0
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.inStock && product.stockQuantity > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                      {product.isFeatured && (
                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-amber-600 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1 rounded-lg transition-colors duration-200">
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(product._id)}
                          className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-lg transition-colors duration-200"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md border">
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Image Source Info */}
      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center">
          <span className="text-green-600 text-lg mr-2">✅</span>
          <div>
            <p className="text-green-800 font-medium">Using Local Images</p>
            <p className="text-green-700 text-sm">All product images are loaded from src/assets/</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsManagement;