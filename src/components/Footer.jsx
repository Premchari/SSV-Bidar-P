import React from 'react';
import { ArrowUpRight, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="inline-flex mb-6 group">
              <img
                src="/ssv-photography-logo-cropped.png"
                alt="SSV Photography Videography and Films"
                className="h-24 w-auto max-w-[240px] object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Capturing Moments. Creating Memories. Shree Siddhi Vinayak Photo Studio is your premier choice for high-end photography services.
            </p>
            <div className="mb-6 border border-white/10 bg-white/[0.03] p-4">
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 block mb-2">Also From SSV</span>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-2xl font-black tracking-tighter text-[#0b376d] bg-white px-2 leading-none">SSV</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-primary">
                      <ArrowUpRight size={17} strokeWidth={3} />
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gray-300">Finance & Auto Leasing</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/ssv_photography777/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-white tracking-widest uppercase text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/portfolio" className="hover:text-accent transition-colors">Portfolio</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-accent transition-colors">Owner Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-white tracking-widest uppercase text-sm">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services" className="hover:text-accent transition-colors">Pre-Wedding Shoot</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Cinematic Videography</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Candid Photography</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Drone & LED Display</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Maternity & Baby Shoot</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-white tracking-widest uppercase text-sm">Contact Info</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="text-accent shrink-0" size={18} />
                <span className="text-sm">S.S.V Photography & Films, New Adarsh Colony 3rd Phase, Adarsh Colony, Bidar, Karnataka 585403</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-accent shrink-0" size={18} />
                <span className="text-sm">+91 84318 12193 / 86181 56721</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-accent shrink-0" size={18} />
                <span className="text-sm">hello@ssvstudio.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-xs">
          <p>© 2026 SSV Photo Studio. All rights reserved. Designed by @Premchari_pavan ❤️ for excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
