import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Eye } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState(null);

  const categories = ['All', 'Weddings', 'Pre-wedding', 'Events', 'Portraits'];

  const photos = [
    { id: 1, category: 'Weddings', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop', title: 'Eternal Vows' },
    { id: 2, category: 'Pre-wedding', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop', title: 'Golden Hour' },
    { id: 3, category: 'Events', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop', title: 'Corporate Gala' },
    { id: 4, category: 'Portraits', url: 'https://images.unsplash.com/photo-1509130298739-651801c76e96?q=80&w=2070&auto=format&fit=crop', title: 'Elegance' },
    { id: 5, category: 'Weddings', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', title: 'Tradition' },
    { id: 6, category: 'Pre-wedding', url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=2070&auto=format&fit=crop', title: 'Lover\'s Lane' },
    { id: 7, category: 'Events', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop', title: 'Stage Moment' },
    { id: 8, category: 'Portraits', url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop', title: 'Soulful Eyes' },
    { id: 9, category: 'Weddings', url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop', title: 'Grand Entry' },
  ];

  const filteredPhotos = filter === 'All' ? photos : photos.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.5em] text-sm block mb-4"
          >
            Our Gallery
          </motion.span>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-serif mb-8 text-white"
          >
            Portfolio
          </motion.h1>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-sm uppercase tracking-widest transition-all duration-300 pb-2 border-b-2 hover:text-accent hover:border-accent ${
                  filter === cat ? 'text-accent border-accent' : 'text-gray-500 border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer shadow-2xl"
                onClick={() => setSelectedImg(photo)}
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-90 group-hover:brightness-50"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-110 group-hover:scale-100">
                  <div className="w-12 h-12 rounded-full border border-accent flex items-center justify-center text-accent mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <Eye size={24} />
                  </div>
                  <h3 className="text-xl font-serif text-white uppercase tracking-widest">{photo.title}</h3>
                  <p className="text-accent text-[10px] uppercase tracking-[0.4em] mt-2">{photo.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImg(null)}
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-accent transition-colors z-[70]"
              onClick={() => setSelectedImg(null)}
            >
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-6xl w-full h-[80vh] flex flex-col items-center"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedImg.url}
                alt={selectedImg.title}
                className="w-full h-full object-contain shadow-2xl"
              />
              <div className="mt-6 text-center">
                <h2 className="text-3xl font-serif text-white uppercase tracking-widest mb-2">{selectedImg.title}</h2>
                <div className="flex items-center justify-center space-x-4 text-accent text-sm tracking-widest uppercase">
                  <span>{selectedImg.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/50"></span>
                  <span>SSV Photo Studio</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
