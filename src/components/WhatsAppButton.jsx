import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

const WhatsAppButton = () => {
  const phoneNumber = '918431812193'; // Placeholder - user can change this
  const message = encodeURIComponent('Hello SSV Photo Studio! I would like to book a session.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
      <Motion.a
        href={`tel:+${phoneNumber}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.08 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="w-14 h-14 bg-accent text-primary rounded-full flex items-center justify-center shadow-2xl hover:bg-accent-light transition-colors duration-300"
        aria-label="Call SSV Photo Studio"
      >
        <Phone size={26} />
      </Motion.a>
      <Motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="relative w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#128C7E] transition-colors duration-300"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={32} />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#128C7E]"></span>
        </span>
      </Motion.a>
    </div>
  );
};

export default WhatsAppButton;
