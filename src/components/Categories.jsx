import React, { useState, useEffect } from 'react';

// Import your local images
import floralImage from '../assets/floral.jpg';
import woodyImage from '../assets/woody.jpg';
import freshImage from '../assets/fresh.jpg';
import orientalImage from '../assets/orianetl.jpg';

// Fallback in case images are missing
const fallbackImages = {
  'Floral': 'https://via.placeholder.com/400x300/ec4899/ffffff?text=Floral+Scents',
  'Woody': 'https://via.placeholder.com/400x300/d97706/ffffff?text=Woody+Scents',
  'Fresh': 'https://via.placeholder.com/400x300/06b6d4/ffffff?text=Fresh+Scents',
  'Oriental': 'https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Oriental+Scents'
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  // Map category names to local images
  const localImages = {
    'Floral': floralImage,
    'Woody': woodyImage, 
    'Fresh': freshImage,
    'Oriental': orientalImage
  };

  const categoryStyles = {
    'Floral': { 
      icon: '🌸', 
      gradient: 'from-pink-400 to-rose-400',
      color: 'bg-gradient-to-br from-pink-400 to-rose-400'
    },
    'Woody': { 
      icon: '🌲', 
      gradient: 'from-amber-500 to-orange-500',
      color: 'bg-gradient-to-br from-amber-500 to-orange-500'
    },
    'Fresh': { 
      icon: '🌊', 
      gradient: 'from-cyan-400 to-blue-400',
      color: 'bg-gradient-to-br from-cyan-400 to-blue-400'
    },
    'Oriental': { 
      icon: '🏮', 
      gradient: 'from-purple-500 to-pink-500',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500'
    }
  };

  const handleImageError = (categoryId, categoryName) => {
    console.log(`🖼️ Local image failed for ${categoryName}, using fallback`);
    setImageErrors(prev => ({
      ...prev,
      [categoryId]: fallbackImages[categoryName]
    }));
  };

  const getCategoryImage = (category) => {
    // If image already failed, use fallback
    if (imageErrors[category._id]) {
      return imageErrors[category._id];
    }
    // Use local image
    return localImages[category.name] || fallbackImages[category.name];
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/categories');
        const data = await response.json();
        
        if (data.success) {
          setCategories(data.data);
          console.log('✅ Loaded categories from backend');
        }
      } catch (error) {
        console.log('🔄 Using fallback categories data');
        setCategories([
          { 
            _id: '1', 
            name: 'Floral', 
            description: 'Beautiful floral scents with notes of rose, jasmine, and lily'
          },
          { 
            _id: '2', 
            name: 'Woody', 
            description: 'Earthy and warm scents with sandalwood, cedar, and patchouli'
          },
          { 
            _id: '3', 
            name: 'Fresh', 
            description: 'Clean and refreshing scents with citrus and aquatic notes'
          },
          { 
            _id: '4', 
            name: 'Oriental', 
            description: 'Exotic and spicy scents with amber, vanilla, and musk'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Loading Fragrance Categories...</h2>
          <div className="inline-flex space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text mb-4">
          Fragrance Categories
        </h2>
        <p className="text-lg text-center text-gray-600 mb-12">
          Explore our exclusive collection of scent families
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const style = categoryStyles[category.name] || categoryStyles.Floral;
            const imageUrl = getCategoryImage(category);
            
            return (
              <div 
                key={category._id}
                className="group relative cursor-pointer transform transition-all duration-500 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Main Card */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full flex flex-col border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={imageUrl}
                      alt={`${category.name} fragrance collection`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onError={() => handleImageError(category._id, category.name)}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    
                    {/* Category Icon */}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-3">
                      <span className="text-2xl text-white drop-shadow-lg">{style.icon}</span>
                    </div>
                    
                    {/* Source Indicator */}
                    <div className="absolute top-4 left-4">
                      <div className="bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                        {imageErrors[category._id] ? 'Fallback' : 'Local'}
                      </div>
                    </div>
                    
                    {/* Category Name */}
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-white text-2xl font-bold drop-shadow-2xl">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">
                      {category.name} Collection
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed flex-1">
                      {category.description}
                    </p>
                    
                    {/* Action Button */}
                    <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-purple-600 font-semibold text-sm group-hover:underline">
                        Discover Scents
                      </span>
                      <span className="text-purple-600 transform group-hover:translate-x-1 transition-transform duration-300">
                        →
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${style.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 -z-10 blur-xl`}></div>
              </div>
            );
          })}
        </div>

        {/* Status Info */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="font-semibold text-gray-800">
                {categories.length} Categories • Local Images
              </span>
            </div>
            <div className="h-4 w-px bg-gray-300"></div>
            <div className="text-sm text-gray-600">
              {Object.keys(imageErrors).length} using fallbacks
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;