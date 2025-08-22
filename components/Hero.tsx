import React from 'react';

const Hero: React.FC = () => {
  const handleMenuClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('menu');
    if (targetElement) {
      const headerOffset = 80; // Approximate height of the sticky header in pixels
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-10"></div>
      <img src="https://picsum.photos/1920/1080?random=1" alt="Cozy coffee shop interior" className="absolute top-0 left-0 w-full h-full object-cover"/>
      <div className="relative z-20 p-6">
        <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight mb-4 shadow-text">
          Where Every Sip Tells a Story
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 shadow-text">
          Experience the perfect blend of artisanal coffee, cozy ambiance, and friendly faces. Your daily ritual, elevated.
        </p>
        <a 
          href="#menu" 
          onClick={handleMenuClick}
          className="bg-[#D4A056] text-[#4A2C2A] font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg cursor-pointer"
        >
          View Our Menu
        </a>
      </div>
    </section>
  );
};

export default Hero;