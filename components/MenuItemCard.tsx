
import React from 'react';
import type { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  return (
    <div className="bg-[#F8F5F2] p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center space-x-4">
      <img 
        src={item.image} 
        alt={item.name} 
        className="w-24 h-24 rounded-md object-cover flex-shrink-0"
      />
      <div className="flex-grow">
        <div className="flex justify-between items-baseline">
          <h3 className="text-xl font-semibold font-serif text-[#4A2C2A]">{item.name}</h3>
          <p className="text-lg font-bold text-[#D4A056]">{item.price}</p>
        </div>
        <p className="text-gray-600 mt-2">{item.description}</p>
      </div>
    </div>
  );
};

export default MenuItemCard;