// controllers/collectionController.js
import Collection from '../models/Collection.js';
import Product from '../models/Product.js';

// @desc    Get all collections
// @route   GET /api/collections
// @access  Public
export const getCollections = async (req, res) => {
  try {
    const collections = await Collection.find({ isActive: true })
      .populate('featuredProducts', 'name price images brand')
      .sort({ launchDate: -1 });

    // Convert image paths to full URLs
    const collectionsWithImageUrls = collections.map(collection => ({
      ...collection.toObject(),
      image: collection.image.startsWith('http') ? 
        collection.image : 
        `/assets/${collection.image}`
    }));

    res.json({
      success: true,
      data: collectionsWithImageUrls
    });
  } catch (error) {
    console.error('Get collections error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching collections'
    });
  }
};

// @desc    Get single collection
// @route   GET /api/collections/:id
// @access  Public
export const getCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id)
      .populate('featuredProducts');

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: 'Collection not found'
      });
    }

    res.json({
      success: true,
      data: collection
    });
  } catch (error) {
    console.error('Get collection error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching collection'
    });
  }
};