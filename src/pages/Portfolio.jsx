import React, { useEffect, useMemo, useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Play } from 'lucide-react';
import { getPortfolioPhotos } from '../utils/studioStorage';
import { getStudioVideos, getVideoSource } from '../utils/videoStorage';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [ownerVideos, setOwnerVideos] = useState([]);

  const ownerPhotos = useMemo(() => getPortfolioPhotos(), []);
  const categories = ['All', 'Weddings', 'Pre-wedding', 'Events', 'Portraits', 'Maternity', 'Baby', 'Drone', 'Services'];

  useEffect(() => {
    let isMounted = true;
    getStudioVideos().then((videos) => {
      if (isMounted) {
        setOwnerVideos(
          videos
            .filter((video) => video.placement === 'portfolio')
            .map((video) => ({ ...video, url: getVideoSource(video), mediaType: 'video' }))
        );
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const defaultPhotos = [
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

  const photos = [...ownerPhotos, ...defaultPhotos].map((photo) => ({ ...photo, mediaType: 'photo' }));
  const mediaItems = [...ownerVideos, ...photos];
  const filteredPhotos = filter === 'All' ? mediaItems : mediaItems.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <Motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.3em] md:tracking-[0.5em] text-xs md:text-sm block mb-4"
          >
            Our Gallery
          </Motion.span>
          <Motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-5xl lg:text-7xl font-serif mb-6 md:mb-8 text-white"
          >
            Portfolio
          </Motion.h1>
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

        <Motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <Motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative h-64 md:h-[400px] overflow-hidden rounded-sm cursor-pointer shadow-2xl border border-white/10"
                onClick={() => setSelectedMedia(photo)}
              >
                {photo.mediaType === 'video' ? (
                  <video
                    src={photo.url}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-90 group-hover:brightness-50"
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-90 group-hover:brightness-50"
                  />
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-110 group-hover:scale-100">
                  <div className="w-12 h-12 rounded-full border border-accent flex items-center justify-center text-accent mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    {photo.mediaType === 'video' ? <Play size={24} /> : <Eye size={24} />}
                  </div>
                  <h3 className="text-lg md:text-xl font-serif text-white uppercase tracking-widest">{photo.title}</h3>
                  <p className="text-accent text-[10px] uppercase tracking-[0.4em] mt-2">{photo.category}</p>
                </div>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

        {filteredPhotos.length === 0 && (
          <div className="border border-white/10 bg-white/[0.03] p-12 text-center">
            <p className="text-gray-400">No media in this category yet. Add photos or videos from the owner admin page.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedMedia && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedMedia(null)}
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-accent transition-colors z-[70]"
              onClick={() => setSelectedMedia(null)}
            >
              <X size={40} />
            </button>
            <Motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative max-w-6xl w-full h-[80vh] flex flex-col items-center"
              onClick={e => e.stopPropagation()}
            >
              {selectedMedia.mediaType === 'video' ? (
                <video
                  src={selectedMedia.url}
                  className="w-full h-full object-contain shadow-2xl rounded-sm bg-black"
                  controls
                  autoPlay
                />
              ) : (
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="w-full h-full object-contain shadow-2xl"
                />
              )}
              <div className="mt-6 text-center">
                <h2 className="text-2xl md:text-3xl font-serif text-white uppercase tracking-widest mb-2">{selectedMedia.title}</h2>
                <div className="flex items-center justify-center space-x-4 text-accent text-sm tracking-widest uppercase">
                  <span>{selectedMedia.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/50"></span>
                  <span>SSV Photo Studio</span>
                </div>
              </div>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
