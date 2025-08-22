
import React from 'react';
import { MapPinIcon } from './icons/MapPinIcon';
import { MailIcon } from './icons/MailIcon';
import { PhoneIcon } from './icons/PhoneIcon';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-[#4A2C2A] text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Visit Us</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-20">
          <div className="flex flex-col items-center">
            <MapPinIcon className="w-10 h-10 mb-3 text-[#D4A056]" />
            <h3 className="text-xl font-semibold mb-1">Address</h3>
            <p>123 Coffee Lane, Brewtown, CA 90210</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-xl font-semibold mb-2">Hours</h3>
            <p>Mon - Fri: 6:00 AM - 6:00 PM</p>
            <p>Sat - Sun: 7:00 AM - 5:00 PM</p>
          </div>
          <div className="flex flex-col items-center">
             <h3 className="text-xl font-semibold mb-2">Contact</h3>
             <div className="flex items-center space-x-2 mb-1">
                <PhoneIcon className="w-5 h-5 text-[#D4A056]"/>
                <span>(555) 123-4567</span>
             </div>
             <div className="flex items-center space-x-2">
                <MailIcon className="w-5 h-5 text-[#D4A056]"/>
                <span>hello@dailygrind.com</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
