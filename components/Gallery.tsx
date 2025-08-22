
import React from 'react';

const images = [
  'https://magazine.coffee/files/1/uploads/images/0%200%20Spring%202023/image00005(1).jpeg',
  'https://www.chicagotribune.com/wp-content/uploads/migration/2017/10/20/MHJVCZSEMFFQ7MD7QFRSP75L6I.jpg?w=640',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQH64bqK6yckac36G3cFnfnKKoKALoFKD1A&s',
  'https://media-cdn.tripadvisor.com/media/photo-s/1c/2a/c1/6c/daily-grind-coffee-shop.jpg',
  'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/c7/9c/ac/the-gallery-coffee-shop.jpg?w=900&h=500&s=1',
  'https://media.istockphoto.com/id/477557951/pt/foto/x%C3%ADcara-de-caf%C3%A9-cappuccino-com-caramelo-cora%C3%A7%C3%A3o-forma-fundo-de-madeira.jpg?s=170667a&w=0&k=20&c=xEou64YzX2kSWL7DoslfclFvBT6GmjiSFKRH0UdcHTc=',
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#4A2C2A] mb-12">Moments at The Grind</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg">
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
