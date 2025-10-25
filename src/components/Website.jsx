import React from 'react';
import Header from './Header';
import Hero from './Hero';
import FeaturedProducts from './FeaturedProducts';
import Categories from './Categories';
import Testimonials from './Testimonials';
import Footer from './Footer';

const Website = () => {
  return (
    <div className="min-h-screen bg-white">
   
      <Hero />
      <FeaturedProducts />
      <Categories />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Website;