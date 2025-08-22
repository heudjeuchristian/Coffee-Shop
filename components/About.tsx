
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#F8F5F2]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://www.untappedcities.com/content/images/wp-content/uploads/2018/01/milk-and-roses-nyc-untapped-cities-greenpoint-coffee-shop.jpg" 
              alt="Barista making coffee" 
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-4xl font-bold text-[#4A2C2A] mb-4">Our Story</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              The Daily Grind was born from a simple idea to create a welcoming space where people can connect over a truly exceptional cup of coffee. We believe that coffee is more than just a drink; it's a ritual, a comfort, and a catalyst for great conversations.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We partner with sustainable farms to source the finest beans from around the world. Each batch is roasted with precision and care, ensuring that every cup we serve is a testament to our passion for quality. Come in, relax, and be part of our story.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
