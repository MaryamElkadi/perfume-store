// routes/test.js
import express from 'express';
import Product from '../models/Product.js';
import Category from '../models/Category.js';

const router = express.Router();

// @desc    Test API endpoint
// @route   GET /api/test
// @access  Public
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is running!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// @desc    Seed sample data
// @route   POST /api/test/seed
// @access  Public (remove in production)
router.post('/seed', async (req, res) => {
  try {
    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Create categories
    const categories = await Category.create([
      {
        name: 'Floral',
        description: 'Floral fragrances with notes of flowers'
      },
      {
        name: 'Woody',
        description: 'Woody fragrances with earthy notes'
      },
      {
        name: 'Citrus',
        description: 'Citrus fragrances with fresh, zesty notes'
      },
      {
        name: 'Oriental',
        description: 'Oriental fragrances with spicy, exotic notes'
      },
      {
        name: 'Fresh',
        description: 'Fresh and clean fragrances'
      },
      {
        name: 'Spicy',
        description: 'Spicy fragrances with warm notes'
      },
      {
        name: 'Aquatic',
        description: 'Aquatic fragrances with marine notes'
      }
    ]);

    // Create products
    const products = await Product.create([
      {
        name: 'Floral Elegance',
        description: 'A beautiful floral fragrance with notes of rose and jasmine. Perfect for daytime wear and special occasions.',
        price: 89.99,
        originalPrice: 99.99,
        images: ['perfume1.jpg', 'perfume2.jpg'],
        category: categories[0]._id, // Floral
        brand: 'Luxury Scents',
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
        salesCount: 45
      },
      {
        name: 'Woody Mystique',
        description: 'A deep woody fragrance with sandalwood and patchouli. Masculine and sophisticated.',
        price: 79.99,
        originalPrice: 79.99,
        images: ['perfume3.jpg', 'perfume4.jpg'],
        category: categories[1]._id, // Woody
        brand: 'Forest Aromas',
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
        salesCount: 32
      },
      {
        name: 'Citrus Fresh',
        description: 'A refreshing citrus blend perfect for summer. Energizing and vibrant.',
        price: 69.99,
        originalPrice: 79.99,
        images: ['perfume5.jpg', 'perfume6.jpg'],
        category: categories[2]._id, // Citrus
        brand: 'Sunshine Scents',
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
        salesCount: 67
      },
      {
        name: 'Oriental Dreams',
        description: 'An exotic oriental fragrance with spicy notes. Mysterious and alluring.',
        price: 99.99,
        originalPrice: 119.99,
        images: ['perfume7.jpg', 'perfume8.jpg'],
        category: categories[3]._id, // Oriental
        brand: 'Eastern Mystique',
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
        salesCount: 89
      }
    ]);

    res.json({
      success: true,
      message: 'Sample data seeded successfully',
      products: products.length,
      categories: categories.length
    });
  } catch (error) {
    console.error('Seed data error:', error);
    res.status(500).json({
      success: false,
      message: 'Error seeding data',
      error: error.message
    });
  }
});

export default router;