
import React from 'react';
import type { Testimonial } from '../types';
import { QuoteIcon } from './icons/QuoteIcon';

const testimonials: Testimonial[] = [
  {
    quote: "The best coffee I've had in a long time. The atmosphere is so cozy and welcoming. I could spend all day here!",
    author: "— Sarah J."
  },
  {
    quote: "An absolute gem! The baristas are true artists and incredibly friendly. The Honey Lavender Haze is a must-try.",
    author: "— Michael B."
  },
  {
    quote: "My go-to spot for my morning cold brew. Consistently smooth, rich, and delicious. The staff always brightens my day.",
    author: "— Emily R."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#F8F5F2]">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#4A2C2A] mb-12">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md flex flex-col">
              <QuoteIcon className="w-8 h-8 text-[#D4A056] mb-4"/>
              <p className="text-gray-700 italic flex-grow">"{testimonial.quote}"</p>
              <p className="text-right font-bold text-[#4A2C2A] mt-6">{testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
