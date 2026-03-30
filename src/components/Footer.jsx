import React from 'react';
import { Camera, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <Camera className="w-8 h-8 text-accent group-hover:rotate-12 transition-transform duration-300" />
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-tighter">SSV</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent leading-none">Photo Studio</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Capturing Moments. Creating Memories. Shree Siddhi Vinayak Photo Studio is your premier choice for high-end photography services.
            </p>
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
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-serif mb-6 text-white tracking-widest uppercase text-sm">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services" className="hover:text-accent transition-colors">Wedding Photography</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Pre-Wedding Shoots</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Event Coverage</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Maternity & Baby</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Studio Portraits</Link></li>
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
          <p>© {new Date().getFullYear()} SSV Photo Studio. All rights reserved. Designed with ❤️ for excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
