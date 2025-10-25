import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Collection from './models/Collection.js'; // Add this import
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const categories = [
  {
    name: 'Floral',
    description: 'Beautiful floral scents with notes of rose, jasmine, and lily',
    image: '../src/assts/src/assets/c7181249-b03a-4be4-87db-d5f014021e27.jpg'
  },
  {
    name: 'Woody',
    description: 'Earthy and warm scents with sandalwood, cedar, and patchouli',
    image: 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
  },
  {
    name: 'Fresh',
    description: 'Clean and refreshing scents with citrus and aquatic notes',
    image: 'https://images.unsplash.com/photo-1615634260167-85aae84d50e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
  },
  {
    name: 'Oriental',
    description: 'Exotic and spicy scents with amber, vanilla, and musk',
    image: 'https://images.unsplash.com/photo-1595425838536-75a0fe9c6650?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
  }
];

const collections = [
  {
    name: 'Spring Blossom',
    description: 'Fresh floral scents that capture the essence of blooming gardens and new beginnings.',
    season: 'Spring',
    image: 'https://images.unsplash.com/photo-1615634260167-85aae84d50e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    themeColor: '#EC4899'
  },
  {
    name: 'Summer Breeze',
    description: 'Light, citrusy fragrances that evoke sunny beaches and tropical vacations.',
    season: 'Summer',
    image: 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    themeColor: '#06B6D4'
  },
  {
    name: 'Autumn Spice',
    description: 'Warm, spicy notes with hints of cinnamon, amber, and woods. Perfect for cozy evenings.',
    season: 'Autumn',
    image: 'https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    themeColor: '#F59E0B'
  },
  {
    name: 'Winter Mystique',
    description: 'Deep, luxurious scents with notes of oud, leather, and vanilla. Mysterious and captivating.',
    season: 'Winter',
    image: 'https://images.unsplash.com/photo-1615634260167-0462f36a5c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    themeColor: '#3B82F6'
  },
  {
    name: 'Timeless Elegance',
    description: 'Classic fragrances that transcend seasons. Sophisticated and always in style.',
    season: 'All Year',
    image: 'https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    themeColor: '#8B5CF6'
  }
];

const products = [
  {
    name: "Midnight Rose",
    description: "A captivating blend of dark roses, black currant, and musk. Perfect for evening wear and special occasions.",
    price: 89.99,
    originalPrice: 109.99,
    brand: "Luxuria",
    category: null, // Will be set dynamically
    size: "100ml",
    fragranceNotes: {
      topNotes: ['Black Currant', 'Bergamot'],
      middleNotes: ['Dark Rose', 'Jasmine'],
      baseNotes: ['Musk', 'Amber', 'Vanilla']
    },
    stockQuantity: 45,
    isFeatured: true,
    inStock: true,
    rating: 4.5,
    reviewCount: 128,
    salesCount: 89,
    images: [
      'https://images.unsplash.com/photo-1544468266-6a8948001c78?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?w=400&h=400&fit=crop'
    ]
  },
  {
    name: "Ocean Breeze",
    description: "Fresh aquatic scent with sea salt, bergamot, and white musk. Ideal for daily wear and summer days.",
    price: 79.99,
    brand: "Aqua Essence",
    category: null,
    size: "100ml",
    fragranceNotes: {
      topNotes: ['Sea Salt', 'Bergamot', 'Lemon'],
      middleNotes: ['Ocean Air', 'Lily', 'Jasmine'],
      baseNotes: ['White Musk', 'Driftwood', 'Amberwood']
    },
    stockQuantity: 32,
    isFeatured: true,
    inStock: true,
    rating: 4.3,
    reviewCount: 95,
    salesCount: 67,
    images: [
      'https://images.unsplash.com/photo-1547887536-4f0e2d4d6462?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1615634260167-85aae84d50e6?w=400&h=400&fit=crop'
    ]
  },
  {
    name: "Velvet Amber",
    description: "Warm and sensual amber with hints of vanilla and spice. A luxurious fragrance for confident individuals.",
    price: 99.99,
    originalPrice: 119.99,
    brand: "Royal Scents",
    category: null,
    size: "100ml",
    fragranceNotes: {
      topNotes: ['Saffron', 'Pink Pepper'],
      middleNotes: ['Amber', 'Vanilla Orchid'],
      baseNotes: ['Sandalwood', 'Patchouli', 'Tonka Bean']
    },
    stockQuantity: 18,
    isFeatured: true,
    inStock: true,
    rating: 4.7,
    reviewCount: 64,
    salesCount: 42,
    images: [
      'https://images.unsplash.com/photo-1544468266-6a8948001c78?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1595425838536-75a0fe9c6650?w=400&h=400&fit=crop'
    ]
  },
  {
    name: "Citrus Bloom",
    description: "Bright and energetic citrus notes blended with delicate white flowers. Perfect for daytime and office wear.",
    price: 69.99,
    brand: "Fresh & Co",
    category: null,
    size: "100ml",
    fragranceNotes: {
      topNotes: ['Grapefruit', 'Mandarin', 'Lemon Zest'],
      middleNotes: ['Orange Blossom', 'Neroli', 'Jasmine'],
      baseNotes: ['Musk', 'Cedarwood', 'Amber']
    },
    stockQuantity: 0,
    isFeatured: false,
    inStock: false,
    rating: 4.2,
    reviewCount: 87,
    salesCount: 53,
    images: [
      'https://images.unsplash.com/photo-1547887538-9b9b58f8d0c2?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1594007662436-5f0b3ea1f949?w=400&h=400&fit=crop'
    ]
  },
  {
    name: "Woody Elegance",
    description: "Sophisticated woody fragrance with sandalwood, vetiver, and subtle spice notes.",
    price: 94.99,
    brand: "Forest Mystique",
    category: null,
    size: "100ml",
    fragranceNotes: {
      topNotes: ['Cardamom', 'Bergamot'],
      middleNotes: ['Sandalwood', 'Cedarwood'],
      baseNotes: ['Vetiver', 'Leather', 'Amber']
    },
    stockQuantity: 25,
    isFeatured: true,
    inStock: true,
    rating: 4.6,
    reviewCount: 73,
    salesCount: 38,
    images: [
      'https://images.unsplash.com/photo-1590736969955-1d0c69da8e8a?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544468266-6a8948001c78?w=400&h=400&fit=crop'
    ]
  },
  {
    name: "Oriental Nights",
    description: "Exotic oriental blend with oud, rose, and precious spices for a mysterious evening scent.",
    price: 119.99,
    originalPrice: 139.99,
    brand: "Eastern Dreams",
    category: null,
    size: "100ml",
    fragranceNotes: {
      topNotes: ['Saffron', 'Cinnamon'],
      middleNotes: ['Oud', 'Rose', 'Jasmine'],
      baseNotes: ['Amber', 'Vanilla', 'Musk']
    },
    stockQuantity: 12,
    isFeatured: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 56,
    salesCount: 29,
    images: [
      'https://images.unsplash.com/photo-1595425838536-75a0fe9c6650?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544468266-6a8948001c78?w=400&h=400&fit=crop'
    ]
  }
];

const seedData = async () => {
  try {
    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Collection.deleteMany({}); // Clear collections too

    console.log('Existing data destroyed...');

    // Create categories
    const createdCategories = await Category.insertMany(categories);
    console.log('Categories created...');

    // Create collections
    const createdCollections = await Collection.insertMany(collections);
    console.log('Collections created...');

    // Map category names to IDs
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name.toLowerCase()] = cat._id;
    });

    // Assign category IDs to products
    products[0].category = categoryMap['floral']; // Midnight Rose
    products[1].category = categoryMap['fresh'];  // Ocean Breeze
    products[2].category = categoryMap['oriental']; // Velvet Amber
    products[3].category = categoryMap['fresh'];  // Citrus Bloom
    products[4].category = categoryMap['woody'];  // Woody Elegance
    products[5].category = categoryMap['oriental']; // Oriental Nights

    // Create products
    await Product.insertMany(products);
    console.log('Products created...');

    console.log('✅ Data seeded successfully!');
    console.log(`📁 Categories: ${createdCategories.length}`);
    console.log(`📦 Products: ${products.length}`);
    console.log(`🎨 Collections: ${createdCollections.length}`);
    
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

seedData();