import React, { useEffect, useMemo, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Check, Camera, Heart, Users, Award, Zap, Baby, MonitorPlay, Plane, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getServicePhotos } from '../utils/studioStorage';
import { getStudioVideos, getVideoSource } from '../utils/videoStorage';

const Services = () => {
  const ownerServicePhotos = useMemo(() => getServicePhotos(), []);
  const [ownerServiceVideos, setOwnerServiceVideos] = useState([]);

  useEffect(() => {
    let isMounted = true;
    getStudioVideos().then((videos) => {
      if (isMounted) {
        setOwnerServiceVideos(
          videos
            .filter((video) => video.placement === 'service')
            .map((video) => ({ ...video, url: getVideoSource(video) }))
        );
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const completeServices = [
    { name: 'Pre-Wedding Shoot', description: 'Creative couple portraits and cinematic stories before the wedding.', icon: Heart },
    { name: 'Post-Wedding Shoot', description: 'Relaxed couple sessions after the wedding with elegant styling.', icon: Camera },
    { name: 'Cinematic Videography', description: 'Film-style coverage for weddings, events, reels, and highlights.', icon: Video },
    { name: 'Candid Photography', description: 'Natural emotions, reactions, and moments captured beautifully.', icon: Users },
    { name: 'Drone Shooting', description: 'Aerial shots for venues, outdoor events, processions, and films.', icon: Plane },
    { name: 'LED Screen Display', description: 'Live display support for stages, weddings, and celebrations.', icon: MonitorPlay },
    { name: 'Maternity Shoot', description: 'Graceful indoor and outdoor portraits for expecting mothers.', icon: Heart },
    { name: 'Baby Shoot', description: 'Safe, gentle, and joyful sessions for baby milestones.', icon: Baby },
    { name: 'Baby Props Studio', description: 'Theme-based baby portraits with props, backdrops, and studio styling.', icon: Award },
    { name: 'Indoor & Outdoor Shooting', description: 'Custom shoots for families, brands, events, and personal memories.', icon: Zap }
  ];

  const serviceCategories = [
    {
      title: 'Pre-Wedding Shoot',
      subtitle: 'Creative Couple Stories',
      description: 'A styled couple session planned around your chemistry, outfits, location, and story. Perfect for invitations, reels, albums, and cinematic memories before the wedding.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop',
      features: ['Concept planning', 'Indoor & outdoor locations', 'Outfit guidance', 'Couple posing direction', 'Edited high-res photos', 'Short teaser video option'],
      details: ['Location scouting', 'Creative mood board', 'Same-week preview'],
      price: 'Custom packages available',
      id: 'pre-wedding'
    },
    {
      title: 'Post-Wedding Shoot',
      subtitle: 'Elegant After-Wedding Portraits',
      description: 'A relaxed portrait session after the wedding rush, designed for graceful couple frames, family memories, and polished album additions.',
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop',
      features: ['Couple portraits', 'Family portrait options', 'Outdoor or studio setup', 'Soft cinematic lighting', 'Premium retouching', 'Album-ready edits'],
      details: ['Flexible timing', 'Calm guided posing', 'Multiple looks'],
      price: 'Custom packages available',
      id: 'post-wedding'
    },
    {
      title: 'Cinematic Videography',
      subtitle: 'Film-Like Wedding & Event Stories',
      description: 'Professional video coverage with emotional storytelling, smooth camera movement, color grading, music, and highlight edits for a premium film feel.',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
      features: ['Full-event coverage', 'Highlight film', 'Cinematic teaser', 'Edited reels', 'Color-graded footage', 'Music-backed storytelling'],
      details: ['Multi-angle coverage', 'Smooth stabilizer shots', 'Digital delivery'],
      price: 'Custom packages available',
      id: 'cinematic-videography'
    },
    {
      title: 'Candid Photography',
      subtitle: 'Real Emotions, Natural Frames',
      description: 'Unposed, beautiful moments captured quietly as they happen. Ideal for weddings, engagements, ceremonies, birthdays, and family events.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop',
      features: ['Natural expressions', 'Ceremony coverage', 'Family moments', 'Guest interactions', 'Story-focused edits', 'Online gallery delivery'],
      details: ['Discreet coverage', 'Fast key-shot previews', 'Emotion-first editing'],
      price: 'Custom packages available',
      id: 'candid-photography'
    },
    {
      title: 'Drone Shooting',
      subtitle: 'Aerial Views With Scale',
      description: 'High-impact aerial visuals for venues, outdoor celebrations, processions, entrances, and cinematic wedding films.',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2070&auto=format&fit=crop',
      features: ['Aerial venue shots', 'Outdoor event coverage', 'Grand entry visuals', 'Cinematic flyovers', 'High-resolution clips', 'Video package integration'],
      details: ['Pilot-managed shoot', 'Weather-aware planning', 'Venue-friendly approach'],
      price: 'Custom packages available',
      id: 'drone-shooting'
    },
    {
      title: 'LED Screen Display',
      subtitle: 'Live Event Display Support',
      description: 'Professional LED display setup for weddings, receptions, stage programs, and live event visuals that make the venue feel bigger and brighter.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
      features: ['LED screen setup', 'Live event display', 'Stage visuals', 'Photo/video playback', 'Reception support', 'On-site coordination'],
      details: ['Event-ready setup', 'Display content support', 'Clean stage presentation'],
      price: 'Custom packages available',
      id: 'led-screen-display'
    },
    {
      title: 'Maternity Shoot',
      subtitle: 'Graceful Motherhood Portraits',
      description: 'A comfortable maternity session with soft styling, elegant poses, and warm lighting for timeless pregnancy memories.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1974&auto=format&fit=crop',
      features: ['Indoor shoot', 'Outdoor shoot', 'Dress and pose guidance', 'Partner/family portraits', 'Soft retouching', 'Album-ready images'],
      details: ['Comfort-first session', 'Gentle posing direction', 'Studio or natural light'],
      price: 'Custom packages available',
      id: 'maternity-shoot'
    },
    {
      title: 'Baby Shoot',
      subtitle: 'Tiny Milestones, Beautifully Saved',
      description: 'A calm, safe, and joyful session for babies, birthdays, milestones, and family memories with soft light and gentle direction.',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1974&auto=format&fit=crop',
      features: ['Milestone portraits', 'Family frames', 'Soft lighting', 'Baby-safe pacing', 'Edited digital photos', 'Print-ready selections'],
      details: ['Baby-friendly timing', 'Gentle setup changes', 'Parent-assisted session'],
      price: 'Custom packages available',
      id: 'baby-shoot'
    },
    {
      title: 'Baby Props Studio',
      subtitle: 'Styled Themes & Studio Sets',
      description: 'Theme-based baby portraits with curated props, backdrops, studio lighting, and playful styling for adorable keepsake photos.',
      image: 'https://images.unsplash.com/photo-1509130298739-651801c76e96?q=80&w=2070&auto=format&fit=crop',
      features: ['Theme props', 'Studio backdrops', 'Soft studio lighting', 'Birthday setups', 'Creative styling', 'Retouched final photos'],
      details: ['Multiple themes', 'Clean studio setup', 'Parent-approved styling'],
      price: 'Custom packages available',
      id: 'baby-props-studio'
    },
    {
      title: 'Indoor & Outdoor Shooting',
      subtitle: 'Flexible Shoots For Every Story',
      description: 'Custom photography and videography for portraits, families, brands, ceremonies, events, and any personal indoor or outdoor requirement.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
      features: ['Indoor portraits', 'Outdoor portraits', 'Family sessions', 'Brand shoots', 'Event coverage', 'Custom creative direction'],
      details: ['Flexible locations', 'Lighting support', 'Shoot plan included'],
      price: 'Custom packages available',
      id: 'indoor-outdoor-shooting'
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <Motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.3em] md:tracking-[0.5em] text-xs md:text-sm block mb-4"
          >
            What We Do
          </Motion.span>
          <Motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-5xl lg:text-7xl font-serif mb-6 md:mb-8 text-white"
          >
            Our Services
          </Motion.h1>
          <p className="max-w-3xl mx-auto text-gray-400 text-base md:text-lg lg:text-xl font-light leading-relaxed">
            Professional photography and videography tailored to your needs. From wedding stories to baby portraits, drone visuals, and LED display support, we capture every detail with excellence.
          </p>
        </div>

        <section className="mb-32">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {completeServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-b from-white/10 to-white/[0.03] border border-white/10 p-6 rounded-sm hover:border-accent/50 hover:-translate-y-1 transition-all min-h-56 shadow-xl shadow-black/20"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-accent text-xs font-bold tracking-widest">{String(index + 1).padStart(2, '0')}</span>
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h2 className="text-xl font-serif text-white mb-3 leading-tight">{service.name}</h2>
                  <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
                </Motion.div>
              );
            })}
          </div>
        </section>

        <div className="space-y-16 md:space-y-24">
          {serviceCategories.map((service, index) => (
            <Motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden border border-white/10 bg-white/[0.03] p-4 md:p-5 lg:p-10 shadow-2xl shadow-black/30 flex flex-col lg:flex-row gap-8 md:gap-10 lg:gap-16 items-center ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"></div>
              <div className="lg:w-1/2 relative group w-full">
                <div className="relative z-10 overflow-hidden rounded-sm aspect-[4/5] md:aspect-video lg:aspect-[4/5] shadow-2xl bg-secondary">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent opacity-70 group-hover:opacity-45 transition-opacity"></div>
                  <div className="absolute left-5 top-5 border border-white/20 bg-black/40 backdrop-blur px-4 py-2">
                    <span className="text-accent text-xs font-bold tracking-[0.3em]">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                </div>
                <div className={`absolute top-1/2 -translate-y-1/2 w-48 h-48 border border-accent -z-10 opacity-20 ${
                  index % 2 !== 0 ? '-right-12' : '-left-12'
                }`}></div>
              </div>

              <div className="lg:w-1/2 w-full">
                <span className="text-accent text-xs uppercase tracking-[0.35em] font-bold mb-4 block">{service.subtitle}</span>
                <h2 className="text-2xl md:text-3xl lg:text-5xl font-serif text-white mb-4 md:mb-6 uppercase tracking-tight leading-none">{service.title}</h2>
                <p className="text-gray-400 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {service.details.map((detail) => (
                    <span key={detail} className="border border-accent/30 bg-accent/10 px-4 py-2 text-xs uppercase tracking-widest text-accent">
                      {detail}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-10">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3 text-gray-300">
                      <div className="w-6 h-6 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-accent" />
                      </div>
                  <span className="text-sm md:text-base tracking-wide">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-black/30 border border-white/10 p-6 md:p-8 rounded-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-accent/70 transition-colors">
                  <div>
                    <span className="text-accent uppercase text-xs tracking-widest block mb-2 font-bold">Pricing Guide</span>
                  <h4 className="text-lg md:text-2xl font-serif text-white">{service.price}</h4>
                    <p className="text-gray-500 text-sm mt-2">Final quote depends on date, location, duration, and deliverables.</p>
                  </div>
                  <Link to="/contact" className="btn-primary group-hover:scale-105 transition-transform px-10 whitespace-nowrap">Book This Service</Link>
                </div>

                {(ownerServicePhotos.filter((photo) => photo.service === service.title).length > 0 ||
                  ownerServiceVideos.filter((video) => video.service === service.title).length > 0) && (
                  <div className="mt-8">
                    <span className="text-accent uppercase text-xs tracking-widest block mb-4 font-bold">Recent Studio Uploads</span>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {ownerServiceVideos
                        .filter((video) => video.service === service.title)
                        .slice(0, 3)
                        .map((video) => (
                          <div key={video.id} className="relative overflow-hidden border border-white/10 aspect-video rounded-sm bg-black group">
                            <video src={video.url} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" controls preload="metadata" />
                            <div className="absolute inset-x-0 bottom-0 bg-black/75 p-2">
                              <p className="text-white text-xs truncate">{video.title}</p>
                            </div>
                          </div>
                        ))}
                      {ownerServicePhotos
                        .filter((photo) => photo.service === service.title)
                        .slice(0, 6)
                        .map((photo) => (
                          <div key={photo.id} className="relative overflow-hidden border border-white/10 aspect-video rounded-sm group">
                            <img src={photo.url} alt={photo.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-x-0 bottom-0 bg-black/75 p-2">
                              <p className="text-white text-xs truncate">{photo.title}</p>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </Motion.div>
          ))}
        </div>

        <section className="mt-24 md:mt-32 border border-white/10 bg-gradient-to-r from-white/[0.07] via-white/[0.03] to-accent/10 p-6 md:p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <span className="text-accent uppercase tracking-[0.35em] text-xs font-bold block mb-4">Plan Your Shoot</span>
              <h2 className="text-2xl md:text-3xl lg:text-5xl font-serif text-white mb-3 md:mb-5">Need a custom service combination?</h2>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                Combine photography, videography, drone, LED display, studio props, and outdoor coverage into one clean package for your event.
              </p>
            </div>
            <Link to="/contact" className="btn-primary whitespace-nowrap">Get a Quote</Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
