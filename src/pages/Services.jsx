import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Camera, Heart, Users, Star, Award, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      title: 'Wedding Photography',
      subtitle: 'Capturing Timeless Love Stories',
      description: 'Our wedding photography service focuses on cinematic storytelling, candid emotions, and the grand traditions of your big day.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
      features: ['Full day coverage (up to 12 hours)', '2 Lead Photographers', 'Candid & Traditional shots', '400+ High-res edited photos', 'Cinematic Wedding Highlight (5-7 mins)', 'Premium Photobook (12x18 inches)'],
      price: 'Starting from ₹75,000',
      id: 'wedding'
    },
    {
      title: 'Pre-Wedding Shoots',
      subtitle: 'Creative & Dreamy Moments',
      description: 'A dedicated session for couples to express their chemistry in beautiful outdoor or indoor locations before the wedding.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
      features: ['One day shoot (up to 8 hours)', 'Professional Lighting equipment', 'Costume change support', '100+ High-res edited photos', 'Creative Pre-wedding Teaser (1-2 mins)', 'Digital Gallery for sharing'],
      price: 'Starting from ₹25,000',
      id: 'pre-wedding'
    },
    {
      title: 'Event Coverage',
      subtitle: 'Moments from Every Occasion',
      description: 'Comprehensive coverage for birthday parties, housewarming, anniversaries, corporate launches, and conferences.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
      features: ['Flexible hourly packages', 'Candid event highlights', 'On-the-spot photo printing (optional)', 'Instant digital delivery', 'Live video streaming (optional)', 'Professional sound & lighting'],
      price: 'Starting from ₹15,000',
      id: 'events'
    },
    {
      title: 'Studio & Portraits',
      subtitle: 'Professional Personal Branding',
      description: 'High-quality studio portraits for portfolios, corporate profiles, fashion, and family sessions.',
      image: 'https://images.unsplash.com/photo-1509130298739-651801c76e96?q=80&w=2070&auto=format&fit=crop',
      features: ['Studio session (2-3 hours)', 'Professional retouching', 'Multiple backdrop options', '20+ High-res edited portraits', 'Fast 48-hour delivery', 'Social media optimized files'],
      price: 'Starting from ₹8,000',
      id: 'studio'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.5em] text-sm block mb-4"
          >
            What We Do
          </motion.span>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-serif mb-8 text-white"
          >
            Our Services
          </motion.h1>
          <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl font-light leading-relaxed">
            Professional photography tailored to your needs. From grand weddings to intimate portraits, we capture every detail with excellence.
          </p>
        </div>

        <div className="space-y-32">
          {serviceCategories.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row gap-16 items-center ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:w-1/2 relative group">
                <div className="relative z-10 overflow-hidden rounded-sm aspect-[4/5] md:aspect-video lg:aspect-[4/5] shadow-2xl">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                </div>
                <div className={`absolute top-1/2 -translate-y-1/2 w-48 h-48 border-2 border-accent rounded-full -z-10 opacity-20 ${
                  index % 2 !== 0 ? '-right-12' : '-left-12'
                }`}></div>
              </div>

              <div className="lg:w-1/2">
                <span className="text-accent text-sm uppercase tracking-widest font-bold mb-4 block italic">{service.subtitle}</span>
                <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 uppercase tracking-tight">{service.title}</h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3 text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-accent" />
                      </div>
                      <span className="text-sm tracking-wide">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white/5 border border-white/10 p-8 rounded-sm mb-8 flex flex-col md:flex-row justify-between items-center gap-6 group hover:border-accent transition-colors">
                  <div>
                    <span className="text-accent uppercase text-xs tracking-widest block mb-2 font-bold">Pricing Guide</span>
                    <h4 className="text-2xl font-serif text-white">{service.price}</h4>
                  </div>
                  <Link to="/contact" className="btn-primary group-hover:scale-105 transition-transform px-10">Select Package</Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Specialized Services */}
        <section className="mt-40 pt-24 border-t border-white/5">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">Also Specializing In</h2>
            <div className="w-12 h-1 bg-accent mx-auto mb-12"></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: <Heart className="w-8 h-8"/>, name: 'Maternity' },
                { icon: <Award className="w-8 h-8"/>, name: 'Baby Shoot' },
                { icon: <Users className="w-8 h-8"/>, name: 'Family' },
                { icon: <Zap className="w-8 h-8"/>, name: 'Corporate' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center p-8 bg-secondary border border-white/5 hover:border-accent/30 transition-all rounded-sm group hover:-translate-y-2">
                  <div className="text-accent mb-4 transform group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
                  <span className="text-white text-sm uppercase tracking-widest font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
