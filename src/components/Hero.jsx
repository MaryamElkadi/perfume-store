import React from 'react';

const Hero = () => {
  // Smooth scroll to section by ID
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Adjust for fixed header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      console.warn(`Section with id '${sectionId}' not found`);
      // Fallback: scroll to next section
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  // Scroll to featured products section
  const handleShopCollection = () => {
    console.log('Scrolling to featured products...');
    scrollToSection('featured-products');
  };

  // Scroll to categories section
  const handleDiscoverScents = () => {
    console.log('Scrolling to categories...');
    scrollToSection('categories');
  };

  // Scroll to next section (featured products)
  const handleScrollToContent = () => {
    console.log('Scrolling to next section...');
    scrollToSection('featured-products');
  };

  // Handle badge clicks with different scroll targets
  const handleBadgeClick = (badgeType) => {
    console.log(`Clicked on ${badgeType} badge`);
    
    const scrollTargets = {
      premium: 'featured-products', // Scroll to featured products
      natural: 'categories',        // Scroll to categories
      shipping: 'featured-products' // Scroll to featured products
    };

    const messages = {
      premium: '✨ Discover our premium quality fragrances!',
      natural: '🌿 Explore scents made with natural ingredients!',
      shipping: '🚚 Enjoy free shipping on all orders!'
    };

    // Show message
    // Create a temporary notification
    showTempMessage(messages[badgeType]);
    
    // Scroll to appropriate section
    scrollToSection(scrollTargets[badgeType]);
  };

  // Show temporary message
  const showTempMessage = (message) => {
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fadeIn';
    messageEl.textContent = message;
    
    // Add to body
    document.body.appendChild(messageEl);
    
    // Remove after 3 seconds
    setTimeout(() => {
      messageEl.classList.add('animate-fadeOut');
      setTimeout(() => {
        document.body.removeChild(messageEl);
      }, 500);
    }, 3000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1544468266-6a8948001c78?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)',
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Gradient Overlay for visual appeal */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-pink-900/20 to-rose-900/30"></div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-pink-300/20 rounded-full mix-blend-soft-light filter blur-xl opacity-50 animate-float"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-300/20 rounded-full mix-blend-soft-light filter blur-xl opacity-50 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-rose-300/20 rounded-full mix-blend-soft-light filter blur-xl opacity-50 animate-float" style={{animationDelay: '4s'}}></div>
        
        {/* Floating perfume bottle elements */}
        <div className="absolute top-1/4 left-1/4 text-6xl opacity-20 animate-float" style={{animationDelay: '1s'}}>🌸</div>
        <div className="absolute top-1/3 right-1/4 text-4xl opacity-30 animate-float" style={{animationDelay: '3s'}}>💫</div>
        <div className="absolute bottom-1/4 left-1/3 text-5xl opacity-25 animate-float" style={{animationDelay: '5s'}}>✨</div>
        
        {/* Additional floating elements for more visual interest */}
        <div className="absolute top-1/2 right-1/3 text-3xl opacity-40 animate-float" style={{animationDelay: '1.5s'}}>💎</div>
        <div className="absolute bottom-1/3 right-1/4 text-4xl opacity-35 animate-float" style={{animationDelay: '3.5s'}}>🌿</div>
        <div className="absolute top-2/3 left-1/4 text-3xl opacity-30 animate-float" style={{animationDelay: '2.5s'}}>🚀</div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-fadeInUp">
          <div className="inline-block mb-6">
            <span className="text-white/80 text-lg font-light tracking-widest uppercase border-b border-pink-300/50 pb-2">
              Luxury Fragrances
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white">
            Discover
            <span className="block bg-gradient-to-r from-pink-200 via-purple-200 to-rose-200 bg-clip-text text-transparent mt-2">
              Your Scent
            </span>
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto text-white/90 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
          Immerse yourself in the world of exquisite perfumes, where every bottle tells a story of elegance and sophistication.
        </p>
        
        {/* Main Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fadeInUp" style={{animationDelay: '0.4s'}}>
          {/* Shop Collection Button */}
          <button 
            onClick={handleShopCollection}
            className="group bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:bg-white hover:text-purple-600 hover:shadow-2xl hover:border-white active:scale-95 active:bg-purple-100 cursor-pointer shadow-lg"
          >
            <span className="flex items-center gap-3">
              <span className="group-hover:scale-110 transition-transform duration-300 text-xl">🛍️</span>
              Shop Collection
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </span>
          </button>
          
          {/* Discover Scents Button */}
          <button 
            onClick={handleDiscoverScents}
            className="group border-2 border-white text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:bg-white/20 hover:shadow-2xl active:scale-95 active:bg-white/30 cursor-pointer shadow-lg"
          >
            <span className="flex items-center gap-3">
              <span className="group-hover:scale-110 transition-transform duration-300 text-xl">🌸</span>
              Discover Scents
              <span className="group-hover:rotate-180 transition-transform duration-500">🔍</span>
            </span>
          </button>
        </div>

        {/* Featured badges - Now clickable with scroll effects */}
        <div className="flex flex-wrap justify-center gap-6 mt-16 animate-fadeInUp" style={{animationDelay: '0.6s'}}>
          <button 
            onClick={() => handleBadgeClick('premium')}
            className="flex items-center gap-3 text-white/80 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-white/20 hover:text-white active:scale-95 cursor-pointer group border border-white/20 hover:border-white/40"
          >
            <span className="text-2xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">💎</span>
            <span className="font-medium">Premium Quality</span>
          </button>
          
          <button 
            onClick={() => handleBadgeClick('natural')}
            className="flex items-center gap-3 text-white/80 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-white/20 hover:text-white active:scale-95 cursor-pointer group border border-white/20 hover:border-white/40"
          >
            <span className="text-2xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">🌿</span>
            <span className="font-medium">Natural Ingredients</span>
          </button>
          
          <button 
            onClick={() => handleBadgeClick('shipping')}
            className="flex items-center gap-3 text-white/80 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 hover:bg-white/20 hover:text-white active:scale-95 cursor-pointer group border border-white/20 hover:border-white/40"
          >
            <span className="text-2xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">🚚</span>
            <span className="font-medium">Free Shipping</span>
          </button>
        </div>

        {/* Scroll indicator - Now clickable */}
        <button 
          onClick={handleScrollToContent}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:animate-none transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer group"
          aria-label="Scroll to next section"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/60 text-sm font-light hover:text-white transition-colors duration-300 group-hover:translate-y-1">
              Explore More
            </span>
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center hover:border-white transition-colors duration-300 group-hover:shadow-lg">
              <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse group-hover:bg-white"></div>
            </div>
          </div>
        </button>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); }
          to { opacity: 0; transform: translateY(-10px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-fadeOut {
          animation: fadeOut 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Hero;