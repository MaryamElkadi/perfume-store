// models/Collection.js
import mongoose from 'mongoose';

const collectionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  season: {
    type: String,
    required: true,
    enum: ['Spring', 'Summer', 'Autumn', 'Winter', 'All Year']
  },
  image: {
    type: String,
    required: true
  },
  featuredProducts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  launchDate: {
    type: Date,
    default: Date.now
  },
  themeColor: {
    type: String,
    default: '#8B5CF6' // Purple
  }
}, {
  timestamps: true
});

export default mongoose.model('Collection', collectionSchema);