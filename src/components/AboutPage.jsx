import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "Master Perfumer",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
      description: "With over 15 years in fragrance creation, Sarah brings artistry and precision to every scent.",
      specialty: "Floral & Oriental Notes"
    },
    {
      name: "Marcus Rodriguez",
      role: "Head of Innovation",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
      description: "Marcus combines traditional techniques with modern technology to create groundbreaking fragrances.",
      specialty: "Woody & Fresh Accords"
    },
    {
      name: "Elena Petrova",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80",
      description: "Elena's artistic vision shapes the narrative and emotional journey of each collection.",
      specialty: "Concept Development"
    }
  ];

  const milestones = [
    { year: "2010", event: "Founded in a small Paris workshop", icon: "🏭" },
    { year: "2013", event: "Launched first signature collection", icon: "🎯" },
    { year: "2016", event: "Expanded to international markets", icon: "🌍" },
    { year: "2019", event: "Opened flagship store in New York", icon: "🏙️" },
    { year: "2022", event: "Sustainable sourcing initiative", icon: "🌿" },
    { year: "2024", event: "Digital fragrance experience launch", icon: "🚀" }
  ];

  const values = [
    {
      icon: "🎨",
      title: "Artistry",
      description: "Every fragrance is a work of art, crafted with passion and creativity."
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We're committed to ethical sourcing and environmental responsibility."
    },
    {
      icon: "✨",
      title: "Innovation",
      description: "Pushing boundaries while honoring traditional perfumery techniques."
    },
    {
      icon: "❤️",
      title: "Quality",
      description: "Only the finest ingredients meet our exacting standards."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-pink-600/5"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Our Story
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Where art meets science, and every bottle tells a story of passion, 
                precision, and unforgettable moments.
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-gray-800 mb-6">
                  Crafting Memories Through Scent
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Founded in 2010, The Perfumery began as a small workshop in Paris, 
                  driven by a simple belief: fragrance should tell your unique story. 
                  What started as a passion project has grown into a globally recognized 
                  brand, yet we've never lost sight of our artisanal roots.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Each creation is a symphony of carefully selected ingredients, 
                  blending traditional techniques with innovative approaches. We believe 
                  that the right scent can transport you to cherished memories and 
                  inspire new adventures.
                </p>
                <div className="flex flex-wrap gap-4 mt-8">
                  <Link
                    to="/collections"
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                  >
                    Explore Collections
                  </Link>
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-white text-purple-600 border-2 border-purple-600 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all transform hover:scale-105"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl h-96 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="text-white text-center relative z-10">
                    <div className="text-8xl mb-4">🌸</div>
                    <p className="text-xl font-semibold">Since 2010</p>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-float"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The principles that guide every decision we make and every scent we create
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div className="text-5xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Our Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Milestones that shaped The Perfumery into what it is today
              </p>
            </div>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-purple-400 to-pink-400 h-full"></div>
              
              {/* Timeline items */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className="w-1/2 pr-8 pl-8">
                      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                        <div className="flex items-center gap-4 mb-3">
                          <span className="text-3xl">{milestone.icon}</span>
                          <span className="text-2xl font-bold text-purple-600">
                            {milestone.year}
                          </span>
                        </div>
                        <p className="text-gray-700 text-lg">
                          {milestone.event}
                        </p>
                      </div>
                    </div>
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                    <div className="w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Meet Our Masters
              </h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                The passionate artists and innovators behind every unforgettable fragrance
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 border border-white/20"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-white/30"
                  />
                  <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                  <p className="text-purple-200 font-semibold mb-3">{member.role}</p>
                  <p className="text-white/80 mb-4 leading-relaxed">
                    {member.description}
                  </p>
                  <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
                    <span className="text-sm font-semibold">{member.specialty}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Ready to Find Your Signature Scent?
                </h2>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  Join thousands of customers who have discovered their perfect fragrance with us
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <Link
                    to="/shop"
                    className="px-8 py-4 bg-white text-purple-600 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                  >
                    Shop All Fragrances
                  </Link>
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all transform hover:scale-105"
                  >
                    Book Consultation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;