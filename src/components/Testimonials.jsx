import React from 'react';

const Testimonials = () => {
  const testimonials = [
    { text: "The quality of these perfumes is exceptional. I've received so many compliments!", author: "Sarah J." },
    { text: "Essence has become my go-to brand for unique, long-lasting fragrances.", author: "Michael T." },
    { text: "A truly luxury experience with outstanding customer service.", author: "Emily R." }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-amber-800 mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-amber-50 rounded-lg p-6 border border-amber-200">
              <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
              <p className="text-amber-800 font-semibold">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;