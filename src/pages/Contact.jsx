import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Wedding Photography',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', phone: '', service: 'Wedding Photography', message: '' });
    }, 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const contactInfo = [
    { icon: <Phone className="text-accent" />, label: 'Call Us', value: '+91 84318 12193', sub: '+91 86181 56721' },
    { icon: <Mail className="text-accent" />, label: 'Email Us', value: 'hello@ssvstudio.com', sub: '24/7 Support Response' },
    { icon: <MapPin className="text-accent" />, label: 'Visit Us', value: 'S.S.V Photography & Films', sub: 'New Adarsh Colony 3rd Phase, Bidar, 585403' },
  ];

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <Motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-[0.5em] text-sm block mb-4"
          >
            Get In Touch
          </Motion.span>
          <Motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-8xl font-serif mb-8 text-white uppercase tracking-tight"
          >
            Contact Us
          </Motion.h1>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-3xl font-serif text-white mb-8 tracking-widest uppercase italic">Contact Details</h2>
              <div className="space-y-8">
                {contactInfo.map((info, i) => (
                  <Motion.div
                    key={i}
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-6 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-gray-500 text-xs uppercase tracking-widest mb-1 font-bold">{info.label}</h4>
                      <p className="text-xl text-white font-medium mb-1">{info.value}</p>
                      <p className="text-gray-500 text-sm italic">{info.sub}</p>
                    </div>
                  </Motion.div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-secondary rounded-sm border border-white/5 space-y-6">
              <h4 className="text-white font-serif text-xl mb-4 italic">Direct WhatsApp Message</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Prefer a quick chat? Message our lead photographer directly on WhatsApp for instant pricing and availability checks.
              </p>
              <a 
                href="https://wa.me/918431812193" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-3 w-full py-4 bg-[#25D366] text-white rounded-none uppercase tracking-widest font-bold text-sm hover:bg-[#128C7E] transition-colors"
              >
                <MessageCircle size={20} />
                <span>Launch WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-secondary p-8 md:p-12 rounded-sm border border-white/5 shadow-2xl relative overflow-hidden"
            >
              {isSubmitted ? (
                <div className="text-center py-20 space-y-6">
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent mb-8">
                    <CheckCircle2 size={48} className="animate-bounce" />
                  </div>
                  <h3 className="text-4xl font-serif text-white tracking-widest uppercase">Thank You!</h3>
                  <p className="text-gray-400 text-lg max-w-md mx-auto leading-relaxed">
                    Your message has been received. Our team will get back to you within the next 24 hours to discuss your requirements.
                  </p>
                  <button 
                  onClick={() => setIsSubmitted(false)}
                  className="btn-outline px-12 mt-8"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-serif text-white mb-10 tracking-widest uppercase italic border-b border-white/10 pb-6">Book Your Session</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold" htmlFor="name">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          className="w-full bg-primary border border-white/10 p-4 focus:border-accent outline-none transition-colors text-white placeholder-gray-600 font-light"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold" htmlFor="email">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleInputChange}
                          className="w-full bg-primary border border-white/10 p-4 focus:border-accent outline-none transition-colors text-white placeholder-gray-600 font-light"
                          placeholder="example@mail.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold" htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formState.phone}
                          onChange={handleInputChange}
                          className="w-full bg-primary border border-white/10 p-4 focus:border-accent outline-none transition-colors text-white placeholder-gray-600 font-light"
                          placeholder="+91 00000 00000"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold" htmlFor="service">Service Needed</label>
                        <select
                          id="service"
                          name="service"
                          value={formState.service}
                          onChange={handleInputChange}
                          className="w-full bg-primary border border-white/10 p-4 focus:border-accent outline-none transition-colors text-white appearance-none cursor-pointer font-light"
                        >
                          <option>Wedding Photography</option>
                          <option>Pre-Wedding Shoot</option>
                          <option>Event Coverage</option>
                          <option>Studio Portrait</option>
                          <option>Maternity & Baby</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold" htmlFor="message">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows="5"
                        value={formState.message}
                        onChange={handleInputChange}
                        className="w-full bg-primary border border-white/10 p-4 focus:border-accent outline-none transition-colors text-white placeholder-gray-600 font-light resize-none"
                        placeholder="Tell us about your event / requirement..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-5 bg-accent text-primary uppercase tracking-[0.4em] font-bold text-sm hover:bg-accent-dark transition-all duration-300 flex items-center justify-center space-x-3 transform active:scale-95 ${
                        isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -translate-y-1/2 translate-x-1/2 rounded-full rotate-45 border border-white/5 pointer-events-none"></div>
            </Motion.div>
          </div>
        </div>

        {/* Maps Section */}
        <section className="mt-40">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-white mb-4 tracking-widest uppercase italic">Visit Our Studio</h2>
            <p className="text-gray-500 uppercase tracking-widest text-xs font-bold flex items-center justify-center mb-8">
              Open Daily <ChevronRight size={14} className="mx-2 text-accent" /> Professional Studio Space
            </p>
          </div>
          <div className="w-full h-[500px] bg-secondary rounded-sm border border-white/5 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
            <iframe 
              src="https://maps.google.com/maps?q=S.S.V%20Photography%20%26%20Films%2C%20New%20Adarsh%20Colony%203rd%20Phase%2C%20Bidar%2C%20Karnataka&t=&z=14&ie=UTF8&iwloc=&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="SSV Photo Studio Location Map"
              className="w-full h-full"
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
