import React, { useState } from 'react';

// Import local images from src/assets
import midnightRose from '../assets/midnight-rose.jpg';
import oceanBreeze from '../assets/ocean-breeze.jpg';
import velvetAmber from '../assets/velvet-amber.jpg';
import citrusBloom from '../assets/citrus-bloom.jpg';

const FeaturedProducts = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    { 
      id: 1, 
      name: "Midnight Rose", 
      price: "$89.99", 
      description: "A captivating blend of dark roses and musk",
      image: midnightRose,
      category: "Floral"
    },
    { 
      id: 2, 
      name: "Ocean Breeze", 
      price: "$79.99", 
      description: "Fresh aquatic scent with sea salt notes",
      image: oceanBreeze,
      category: "Fresh"
    },
    { 
      id: 3, 
      name: "Velvet Amber", 
      price: "$99.99", 
      description: "Warm and sensual amber with vanilla",
      image: velvetAmber,
      category: "Oriental"
    },
    { 
      id: 4, 
      name: "Citrus Bloom", 
      price: "$69.99", 
      description: "Bright citrus notes with white flowers",
      image: citrusBloom,
      category: "Fresh"
    }
  ];

  // Fallback placeholder in case images fail to load
  const placeholderImage = 'https://via.placeholder.com/400x300/cccccc/969696?text=Perfume+Image';

  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text mb-4">
          Featured Products
        </h2>
        <p className="text-lg text-center text-gray-600 mb-12">
          Discover our most beloved fragrances
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.target.src = placeholderImage;
                  }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm text-gray-800">
                    {product.category}
                  </span>
                </div>
                
                {/* Quick View Button - Shows on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="bg-white/90 backdrop-blur-sm text-purple-600 px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-white hover:scale-105 shadow-lg">
                    👁️ Quick View
                  </button>
                </div>
                
                {/* Product Name Overlay */}
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white text-xl font-bold drop-shadow-lg">
                    {product.name}
                  </h3>
                </div>
              </div>
              
              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                      {product.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <p className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                    {product.price}
                  </p>
                  <div className="flex items-center text-amber-400">
                    <span>⭐</span>
                    <span>⭐</span>
                    <span>⭐</span>
                    <span>⭐</span>
                    <span>⭐</span>
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl group">
                  <span className="flex items-center justify-center gap-2">
                    🛍️ Add to Cart
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </button>
              </div>

              {/* Sparkle effect on hover */}
              {hoveredProduct === product.id && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div className="absolute top-3 right-3 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                  <div className="absolute top-10 left-3 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-10 right-10 w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
                </div>
              )}

              {/* Hover Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-300 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="text-center mt-12">
          <button className="bg-white border-2 border-purple-200 text-purple-600 hover:bg-purple-50 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            View All Products →
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;