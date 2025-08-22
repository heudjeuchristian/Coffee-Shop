
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import type { MenuItem } from './types';

const staticMenuItems: MenuItem[] = [
  { 
    name: 'Classic Drip', 
    description: 'Our signature house blend, smooth and balanced.', 
    price: '$3.00',
    image: 'https://coffeebros.com/cdn/shop/articles/what-is-drip-coffee.jpg?v=1705698791'
  },
  { 
    name: 'Velvet Latte', 
    description: 'Espresso with perfectly steamed milk and a delicate foam.', 
    price: '$4.50',
    image: 'https://images.ctfassets.net/v601h1fyjgba/3UBLNCt8yPDTHTqCePyY0R/3cf83c444420a5e1bb9805a8ca685b82/15697_Keurig_CafeCreations_Mean_Girls_Day_Red_Velvet_COMP_Hi_4-3.jpg'
  },
  { 
    name: 'Spiced Mocha', 
    description: 'Rich chocolate, espresso, and a hint of cinnamon and nutmeg.', 
    price: '$5.00',
    image: 'https://farmtojar.com/wp-content/uploads/2016/11/5BA949BB-3B24-4216-B700-E5FE2AF12F7F.jpeg'
  },
  { 
    name: 'Honey Lavender Haze', 
    description: 'A dreamy latte with floral lavender and sweet honey.', 
    price: '$5.50',
    image: 'https://www.brit.co/media-library/honey-lavender-latte-starbucks-lavender-coffee.jpg?id=51420427&width=800&height=1066&quality=90&coordinates=405%2C0%2C315%2C0'
  },
  { 
    name: 'Cold Brew', 
    description: 'Slow-steeped for 18 hours for a bold, low-acidity coffee.', 
    price: '$4.75',
    image: 'https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2Farchive%2F9eada0d203bfb580d801b478edd553465c7afb52'
  },
  { 
    name: 'Espresso Tonic', 
    description: 'A refreshing mix of chilled espresso and sparkling tonic water.', 
    price: '$5.25',
    image: 'https://res.cloudinary.com/htt8g4cd/images/f_auto,q_auto/v1730823639/wp/07_23_Espresso_Tonic_HERO_Stocksy_4062559_1920x1280/07_23_Espresso_Tonic_HERO_Stocksy_4062559_1920x1280.jpg?_i=AA'
  },
  { 
    name: 'Matcha Green Tea Latte', 
    description: 'Ceremonial grade matcha with steamed milk.', 
    price: '$5.00',
    image: 'https://aubreyskitchen.com/wp-content/uploads/2020/02/Iced-Matcha-Green-Tea-Latte.jpg'
  },
  { 
    name: 'Caramel Macchiato', 
    description: 'Steamed milk marked with espresso and vanilla, topped with caramel.', 
    price: '$4.75',
    image: 'https://www.averiecooks.com/wp-content/uploads/2017/11/caramelmacchiato-18.jpg'
  },
];


const App: React.FC = () => {
  return (
    <div className="bg-[#F8F5F2] text-[#4A4A4A]">
      <Header />
      <main>
        <Hero />
        <Menu menuItems={staticMenuItems} />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;