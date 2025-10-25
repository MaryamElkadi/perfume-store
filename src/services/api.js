// src/api.js
const API_URL = 'http://localhost:5000/api';

// Mock data for development
const mockProducts = [
  {
    _id: '1',
    name: 'Floral Elegance',
    description: 'A beautiful floral fragrance with notes of rose and jasmine. Perfect for daytime wear and special occasions.',
    price: 89.99,
    originalPrice: 99.99,
    images: ['https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
    brand: 'Luxury Scents',
    category: { name: 'Floral' },
    fragranceNotes: {
      topNotes: ['Bergamot', 'Pear'],
      middleNotes: ['Rose', 'Jasmine'],
      baseNotes: ['Musk', 'Vanilla']
    },
    size: '100ml',
    inStock: true,
    stockQuantity: 15,
    isFeatured: true,
    rating: 4.5,
    reviewCount: 23,
    salesCount: 45,
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    name: 'Woody Mystique',
    description: 'A deep woody fragrance with sandalwood and patchouli. Masculine and sophisticated.',
    price: 79.99,
    originalPrice: 79.99,
    images: ['https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
    brand: 'Forest Aromas',
    category: { name: 'Woody' },
    fragranceNotes: {
      topNotes: ['Bergamot', 'Lemon'],
      middleNotes: ['Sandalwood', 'Cedar'],
      baseNotes: ['Patchouli', 'Amber']
    },
    size: '100ml',
    inStock: true,
    stockQuantity: 8,
    isFeatured: false,
    rating: 4.2,
    reviewCount: 15,
    salesCount: 32,
    createdAt: new Date().toISOString()
  },
  {
    _id: '3',
    name: 'Citrus Fresh',
    description: 'A refreshing citrus blend perfect for summer. Energizing and vibrant.',
    price: 69.99,
    originalPrice: 79.99,
    images: ['https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
    brand: 'Sunshine Scents',
    category: { name: 'Citrus' },
    fragranceNotes: {
      topNotes: ['Orange', 'Lemon'],
      middleNotes: ['Bergamot', 'Grapefruit'],
      baseNotes: ['Vetiver', 'Musk']
    },
    size: '50ml',
    inStock: true,
    stockQuantity: 20,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 31,
    salesCount: 67,
    createdAt: new Date().toISOString()
  },
  {
    _id: '4',
    name: 'Oriental Dreams',
    description: 'An exotic oriental fragrance with spicy notes. Mysterious and alluring.',
    price: 99.99,
    originalPrice: 119.99,
    images: ['https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
    brand: 'Eastern Mystique',
    category: { name: 'Oriental' },
    fragranceNotes: {
      topNotes: ['Saffron', 'Cardamom'],
      middleNotes: ['Oud', 'Rose'],
      baseNotes: ['Amber', 'Vanilla']
    },
    size: '100ml',
    inStock: false,
    stockQuantity: 0,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 42,
    salesCount: 89,
    createdAt: new Date().toISOString()
  },
  {
    _id: '5',
    name: 'Aqua Marine',
    description: 'Fresh aquatic notes with marine accents. Clean and invigorating.',
    price: 75.99,
    originalPrice: 85.99,
    images: ['https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
    brand: 'Ocean Breeze',
    category: { name: 'Aquatic' },
    fragranceNotes: {
      topNotes: ['Sea Notes', 'Mandarin'],
      middleNotes: ['Water Lily', 'Jasmine'],
      baseNotes: ['Musk', 'Driftwood']
    },
    size: '100ml',
    inStock: true,
    stockQuantity: 12,
    isFeatured: false,
    rating: 4.3,
    reviewCount: 18,
    salesCount: 28,
    createdAt: new Date().toISOString()
  },
  {
    _id: '6',
    name: 'Spice Market',
    description: 'Warm spicy fragrance with exotic spices. Perfect for evening wear.',
    price: 94.99,
    originalPrice: 94.99,
    images: ['https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'],
    brand: 'Desert Nights',
    category: { name: 'Spicy' },
    fragranceNotes: {
      topNotes: ['Cinnamon', 'Black Pepper'],
      middleNotes: ['Clove', 'Nutmeg'],
      baseNotes: ['Leather', 'Tobacco']
    },
    size: '100ml',
    inStock: true,
    stockQuantity: 6,
    isFeatured: true,
    rating: 4.6,
    reviewCount: 27,
    salesCount: 39,
    createdAt: new Date().toISOString()
  }
];

// Check if backend is available
let backendAvailable = false;

const checkBackendAvailability = async () => {
  try {
    const response = await fetch(`${API_URL}/test`, { 
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    backendAvailable = response.ok;
    console.log('Backend status:', backendAvailable ? 'Connected' : 'Unavailable');
    return backendAvailable;
  } catch (error) {
    backendAvailable = false;
    console.log('Backend unavailable, using mock data');
    return false;
  }
};

// Generic API call function with automatic fallback
const apiCall = async (endpoint, options = {}) => {
  // Check backend availability on first call
  if (backendAvailable === false && !endpoint.includes('/test')) {
    await checkBackendAvailability();
  }

  if (!backendAvailable) {
    // Use mock data
    return simulateApiCall(endpoint, options);
  }

  // Try real API call
  const url = `${API_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  // Add auth token if available
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
    
  } catch (error) {
    console.warn(`API call failed for ${endpoint}, using mock data:`, error.message);
    backendAvailable = false;
    return simulateApiCall(endpoint, options);
  }
};

// Simulate API responses with mock data
const simulateApiCall = (endpoint, options = {}) => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      if (endpoint.startsWith('/products')) {
        if (endpoint === '/products/featured') {
          resolve({
            success: true,
            data: mockProducts.filter(p => p.isFeatured)
          });
        } else if (endpoint.includes('/products/')) {
          const id = endpoint.split('/').pop();
          const product = mockProducts.find(p => p._id === id);
          resolve({
            success: true,
            data: product
          });
        } else {
          // Handle query parameters for products list
          const urlParams = new URLSearchParams(endpoint.split('?')[1]);
          const search = urlParams.get('search');
          const category = urlParams.get('category');
          const minPrice = urlParams.get('minPrice');
          const maxPrice = urlParams.get('maxPrice');
          const page = parseInt(urlParams.get('page')) || 1;
          const limit = 12;

          let filteredProducts = [...mockProducts];

          // Apply filters
          if (search) {
            filteredProducts = filteredProducts.filter(product =>
              product.name.toLowerCase().includes(search.toLowerCase()) ||
              product.brand.toLowerCase().includes(search.toLowerCase()) ||
              product.description.toLowerCase().includes(search.toLowerCase())
            );
          }

          if (category && category !== 'All Categories') {
            filteredProducts = filteredProducts.filter(product =>
              product.category.name === category
            );
          }

          if (minPrice) {
            filteredProducts = filteredProducts.filter(product =>
              product.price >= Number(minPrice)
            );
          }

          if (maxPrice) {
            filteredProducts = filteredProducts.filter(product =>
              product.price <= Number(maxPrice)
            );
          }

          // Simulate pagination
          const startIndex = (page - 1) * limit;
          const endIndex = startIndex + limit;
          const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

          resolve({
            success: true,
            data: paginatedProducts,
            pagination: {
              currentPage: page,
              totalPages: Math.ceil(filteredProducts.length / limit),
              totalProducts: filteredProducts.length,
              hasNext: page < Math.ceil(filteredProducts.length / limit),
              hasPrev: page > 1
            }
          });
        }
      } else if (endpoint === '/categories') {
        const categories = [
          'All Categories',
          'Floral',
          'Woody', 
          'Citrus',
          'Oriental',
          'Fresh',
          'Spicy',
          'Aquatic'
        ];
        resolve({
          success: true,
          data: categories
        });
      } else if (endpoint === '/test') {
        resolve({
          success: true,
          message: 'Mock backend is running',
          mockData: true
        });
      } else {
        resolve({
          success: true,
          data: [],
          message: 'Mock data response'
        });
      }
    }, 500); // Simulate 500ms delay
  });
};

// Auth API
export const authAPI = {
  login: (email, password) => 
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),

  register: (userData) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),

  getProfile: () => apiCall('/auth/profile')
};

// Products API
export const productsAPI = {
  getProducts: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/products?${queryString}`);
  },

  getFeaturedProducts: () => apiCall('/products/featured'),

  getProduct: (id) => apiCall(`/products/${id}`)
};

// Categories API
export const categoriesAPI = {
  getCategories: () => apiCall('/categories')
};

// Test connection
export const testConnection = () => apiCall('/test');

// Check backend status
export const getBackendStatus = () => backendAvailable;

export default apiCall;

export const collectionsAPI = {
  getCollections: () => apiCall('/collections'),
  getCollection: (id) => apiCall(`/collections/${id}`)
};

// Add to your API service
export const contactAPI = {
  submitContact: (formData) => 
    apiCall('/contact', {
      method: 'POST',
      body: JSON.stringify(formData)
    }),
  
  getContactSubmissions: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/contact?${queryString}`);
  }
};