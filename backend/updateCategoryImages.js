import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';
import connectDB from './config/database.js';

dotenv.config();

const categoriesWithImages = [
  {
    name: 'Floral',
    description: 'Beautiful floral scents with notes of rose, jasmine, and lily',
    image: 'https://images.unsplash.com/photo-1590736969955-1d0c97b7f7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80'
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

const updateCategories = async () => {
  try {
    await connectDB();
    
    console.log('🔄 Updating categories with images...');
    
    let updatedCount = 0;
    let createdCount = 0;
    
    for (const categoryData of categoriesWithImages) {
      // Try to update existing category
      const result = await Category.findOneAndUpdate(
        { name: categoryData.name },
        { $set: { 
          description: categoryData.description,
          image: categoryData.image 
        }},
        { new: true, upsert: false }
      );
      
      if (result) {
        console.log(`✅ Updated: ${categoryData.name}`);
        console.log(`   Image: ${categoryData.image}`);
        updatedCount++;
      } else {
        // Create new category if doesn't exist
        const newCategory = await Category.create(categoryData);
        console.log(`🆕 Created: ${newCategory.name}`);
        console.log(`   Image: ${newCategory.image}`);
        createdCount++;
      }
    }
    
    console.log('\n🎉 Update completed!');
    console.log(`📊 Updated: ${updatedCount} categories`);
    console.log(`📊 Created: ${createdCount} categories`);
    console.log(`📊 Total: ${updatedCount + createdCount} categories`);
    
    // Verify the update
    console.log('\n🔍 Verifying categories in database:');
    const allCategories = await Category.find({});
    allCategories.forEach(cat => {
      console.log(`   ${cat.name}: ${cat.image ? '✅ Has image' : '❌ No image'}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating categories:', error);
    process.exit(1);
  }
};

updateCategories();