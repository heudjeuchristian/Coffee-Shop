
import React from 'react';
import type { MenuItem } from '../types';
import MenuItemCard from './MenuItemCard';

interface MenuProps {
  menuItems: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ menuItems }) => {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#4A2C2A] mb-2">Our Menu</h2>
        <p className="text-center text-lg text-gray-600 mb-12">
          Crafted with passion and the finest ingredients.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {menuItems.map((item, index) => (
            <MenuItemCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;