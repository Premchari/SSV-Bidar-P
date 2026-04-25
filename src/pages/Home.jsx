import React from 'react';
import { motion as Motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Heart, Users, Calendar, Award, ArrowRight, Play, Star, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const services = [
    {
      title: 'Pre-Wedding Shoot',
      description: 'Creative couple portraits with cinematic styling before the big day.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
      id: 'pre-wedding'
    },
    {
      title: 'Post-Wedding Shoot',
      description: 'Elegant after-wedding sessions for relaxed, memorable portraits.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
      id: 'post-wedding'
    },
    {
      title: 'Cinematic Videography',
      description: 'Film-style wedding and event videos with emotional storytelling.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
      id: 'cinematic-videography'
    },
    {
      title: 'Candid Photography',
      description: 'Natural, emotional moments captured as they happen.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
      id: 'candid-photography'
    },
    {
      title: 'Drone Shooting',
      description: 'Aerial visuals for grand venues, outdoor events, and cinematic films.',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop',
      id: 'drone-shooting'
    },
    {
      title: 'LED Screen Display',
      description: 'Live display support for weddings, events, and stage programs.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
      id: 'led-screen'
    },
    {
      title: 'Maternity Shoot',
      description: 'Graceful pregnancy portraits with studio and outdoor options.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1974&auto=format&fit=crop',
      id: 'maternity-shoot'
    },
    {
      title: 'Baby Shoot',
      description: 'Soft, safe, and joyful photo sessions for little milestones.',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1974&auto=format&fit=crop',
      id: 'baby-shoot'
    },
    {
      title: 'Baby Props Studio',
      description: 'Theme-based baby portraits with props, backdrops, and styling.',
      image: 'https://images.unsplash.com/photo-1509130298739-651801c76e96?q=80&w=2070&auto=format&fit=crop',
      id: 'baby-props-studio'
    },
    {
      title: 'Indoor & Outdoor Shooting',
      description: 'Flexible shoots for any personal, family, brand, or event need.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
      id: 'indoor-outdoor-shooting'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Bride',
      text: 'SSV Studio made our wedding memories eternal. Their professionalism and artistic vision are unmatched!',
      rating: 5
    },
    {
      name: 'Rahul Mehta',
      role: 'Corporate Event Manager',
      text: 'Fantastic event coverage. The attention to detail was exceptional. Highly recommended for any event.',
      rating: 5
    },
    {
      name: 'Anjali V.',
      role: 'Fashion Model',
      text: 'The portfolio shoot was amazing. They know exactly how to use lighting and angles to get the best shot.',
      rating: 5
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <Motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-50"
          />
        </Motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-primary z-[1]"></div>
        
        <div className="relative z-10 text-center px-6">
          <Motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="text-accent text-sm md:text-base uppercase tracking-[0.5em] mb-4 block">Shree Siddhi Vinayak</span>
            <h1 className="text-4xl md:text-8xl font-serif font-bold text-white mb-6 tracking-tight leading-tight">
              Capturing Moments.<br />
              <span className="text-accent">Creating Memories.</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light tracking-wide leading-relaxed">
              We specialize in turning your precious life moments into timeless works of art through our cinematic photography services.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/contact" className="btn-primary w-full md:w-auto">Book a Session</Link>
              <Link to="/portfolio" className="btn-outline w-full md:w-auto">View Portfolio</Link>
            </div>
          </Motion.div>
        </div>

        <Motion.div 
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce"
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-accent to-transparent"></div>
        </Motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-primary relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 rounded-lg overflow-hidden translate-x-4 -translate-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop" 
                  alt="Studio Owner" 
                  className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute top-0 left-0 w-full h-full border-2 border-accent rounded-lg z-0 -translate-x-4 translate-y-4 opacity-50"></div>
            </Motion.div>

            <Motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <span className="text-accent text-sm uppercase tracking-widest block mb-4 italic">Our Story</span>
              <h2 className="section-title">Passion Behind The Lens</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                At SSV (Shree Siddhi Vinayak) Photo Studio, we believe every photograph tells a story. With over 10 years of experience, we have mastered the art of capturing the authentic emotions and candid beauty of life milestones.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-3xl font-serif text-accent mb-2">10+</h4>
                  <p className="text-sm uppercase tracking-tighter text-gray-500">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-serif text-accent mb-2">500+</h4>
                  <p className="text-sm uppercase tracking-tighter text-gray-500">Weddings Covered</p>
                </div>
              </div>
              <Link to="/about" className="text-accent font-bold uppercase tracking-widest flex items-center hover:translate-x-2 transition-transform">
                Read More About Us <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-accent text-sm uppercase tracking-[0.3em] block mb-4">What We Offer</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-6">Our Services</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <Motion.div
                key={service.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden bg-primary"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-50"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-serif mb-2 text-white group-hover:text-accent transition-colors">{service.title}</h3>
                  <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">{service.description}</p>
                  <Link to="/services" className="text-accent text-xs font-bold uppercase tracking-widest flex items-center group/link">
                    Explore Details <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-accent text-sm uppercase tracking-widest block mb-4">Our Gallery</span>
              <h2 className="text-4xl md:text-6xl font-serif">Recent Work</h2>
            </div>
            <Link to="/portfolio" className="btn-outline">View Full Gallery</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
            <div className="md:col-span-8 overflow-hidden rounded-sm relative group cursor-pointer h-[350px] md:h-full">
              <img src="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop" alt="P-1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white border border-white px-6 py-2 uppercase tracking-widest scale-90 group-hover:scale-100 transition-transform">Wedding Essentials</span>
              </div>
            </div>
            <div className="md:col-span-4 grid grid-rows-2 gap-6 h-[500px] md:h-full">
              <div className="overflow-hidden rounded-sm relative group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" alt="P-2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white border border-white px-6 py-2 uppercase tracking-widest scale-90 group-hover:scale-100 transition-transform">Portrait</span>
                </div>
              </div>
              <div className="overflow-hidden rounded-sm relative group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=2070&auto=format&fit=crop" alt="P-3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white border border-white px-6 py-2 uppercase tracking-widest scale-90 group-hover:scale-100 transition-transform">Couple</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-accent text-sm uppercase tracking-[0.3em] block mb-4">Client Feedback</span>
            <h2 className="text-4xl md:text-5xl font-serif">What They Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, index) => (
              <Motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass-card flex flex-col items-center text-center group"
              >
                <div className="flex mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-gray-300 mb-8 italic italic leading-relaxed">"{t.text}"</p>
                <div className="mt-auto">
                  <h4 className="text-white font-serif text-lg">{t.name}</h4>
                  <p className="text-accent text-xs uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1493863641943-9b68992a8d07?q=80&w=2058&auto=format&fit=crop" 
            alt="CTA BG" 
            className="w-full h-full object-cover brightness-[0.2]"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <Motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-7xl font-serif mb-8 text-white">Ready to capture your story?</h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
              Don't let your special moments fade away. Book a session with SSV Studio today and let us create memories that last forever.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/contact" className="btn-primary px-12">Get in Touch</Link>
              <a href="tel:+918431812193" className="flex items-center space-x-3 text-white hover:text-accent transition-colors group">
                <div className="w-12 h-12 rounded-full border border-accent flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                  <Phone size={20} />
                </div>
                <span className="text-lg font-serif">+91 84318 12193</span>
              </a>
            </div>
          </Motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
