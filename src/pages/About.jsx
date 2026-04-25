import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Camera, Users, Award, ShieldCheck, Heart, Star, Sparkles, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '10+', icon: <ShieldCheck size={28} /> },
    { label: 'Happy Clients', value: '2500+', icon: <Heart size={28} /> },
    { label: 'Awards Won', value: '15+', icon: <Award size={28} /> },
    { label: 'Photographs Taken', value: '1M+', icon: <Sparkles size={28} /> },
  ];

  const team = [
    {
      name: 'Shree Vinayak',
      role: 'Founder & Lead Photographer',
      image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop',
      bio: 'Visionary artist with a passion for capturing the essence of human emotion through cinematic photography.'
    },
    {
      name: 'Anjali Devi',
      role: 'Senior Wedding Stylist',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      bio: 'Expert in conceptualizing and styling wedding shoots to ensure every frame looks like a masterpiece.'
    },
    {
      name: 'Vikram Singh',
      role: 'Head of Cinematography',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
      bio: 'Award-winning cinematographer specializing in high-end wedding films and corporate storytelling.'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <Motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.3em] md:tracking-[0.5em] text-xs md:text-sm block mb-4"
          >
            The Journey of SSV
          </Motion.span>
          <Motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-6xl lg:text-8xl font-serif mb-6 md:mb-8 text-white uppercase tracking-tight"
          >
            Our Story
          </Motion.h1>
          <div className="w-16 md:w-24 h-1 bg-accent mx-auto"></div>
        </div>

        {/* Story Section */}
        <section className="mb-20 md:mb-40">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <Motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-serif text-white tracking-widest uppercase">Shree Siddhi Vinayak</h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Founded in 2014 by Shree Vinayak, SSV Photo Studio began with a simple vision: to transform fleeting moments into perpetual memories. What started as a small passion project in Bangalore has grown into a leading name in cinematic photography across India.
              </p>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Our philosophy is simple: we don't just "take" photos; we craft stories. We believe that every individual, every couple, and every family has a unique narrative that deserves to be told with elegance, authenticity, and a touch of cinematic flair.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-serif text-accent">10+</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Years of Excellence</span>
                </div>
                <div className="w-12 h-[1px] bg-white/10 hidden sm:block"></div>
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-serif text-accent">2500+</span>
                  <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Projects Completed</span>
                </div>
              </div>
            </Motion.div>
            <Motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="overflow-hidden rounded-sm aspect-video shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop"
                  alt="Studio History"
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-accent/10 border border-accent/20 rounded-full -z-10 animate-pulse"></div>
            </Motion.div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-40 py-20 bg-secondary rounded-sm border border-white/5 relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 container mx-auto px-6 relative z-10">
            {stats.map((stat, i) => (
              <Motion.div
                key={i}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="text-accent mb-6 transform group-hover:scale-125 transition-transform duration-300">{stat.icon}</div>
                <h3 className="text-4xl font-serif text-white mb-2">{stat.value}</h3>
                <p className="text-gray-500 text-xs uppercase tracking-[0.3em] font-bold">{stat.label}</p>
              </Motion.div>
            ))}
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </section>

        {/* Team Section */}
        <section>
          <div className="text-center mb-20">
            <span className="text-accent uppercase tracking-widest text-sm block mb-4 italic">Visionaries</span>
            <h2 className="text-4xl md:text-6xl font-serif text-white uppercase tracking-tight">Meet The Experts</h2>
            <div className="w-12 h-1 bg-accent mx-auto mt-6"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <Motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="group flex flex-col items-center text-center p-8 bg-white/5 border border-white/5 hover:border-accent/40 transition-all duration-500 rounded-sm"
              >
                <div className="w-48 h-48 rounded-full overflow-hidden mb-8 border-4 border-white/10 group-hover:border-accent transition-colors duration-500">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125" />
                </div>
                <h4 className="text-2xl font-serif text-white mb-2">{member.name}</h4>
                <p className="text-accent text-xs uppercase tracking-[0.3em] font-bold mb-6 italic">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-10 italic">"{member.bio}"</p>
                <div className="mt-auto flex space-x-4">
                  <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-accent hover:text-primary transition-all duration-300"><Camera size={14} /></a>
                  <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-accent hover:text-primary transition-all duration-300"><Heart size={14} /></a>
                </div>
              </Motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action Inside About */}
        <section className="mt-40 text-center p-20 glass-card relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-serif text-white mb-8 tracking-widest uppercase">Experience The Excellence</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 font-light">
              Join the hundreds of satisfied clients who have trusted SSV Studio with their most precious moments.
            </p>
            <Link to="/contact" className="btn-primary px-16">Contact Us Today</Link>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-accent/5 to-transparent -z-0"></div>
        </section>
      </div>
    </div>
  );
};

export default About;
