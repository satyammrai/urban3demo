import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Residential',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to an API
    alert('Thank you for your inquiry! Our team will contact you shortly.');
    setFormState({ name: '', email: '', phone: '', service: 'Residential', message: '' });
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-dark text-white px-6 md:px-12 lg:px-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Get in <span className="text-brand-gold italic">Touch</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Ready to start your project? Contact our Gurugram office for a free consultation and quote. We're here to help you find the perfect glass solution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-1">Call Us</p>
                      <p className="text-lg font-bold">+91 98765 43210</p>
                      <p className="text-sm text-gray-500">Mon-Sat, 10am-7pm</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-1">Email Us</p>
                      <p className="text-lg font-bold">info@urbanglass.in</p>
                      <p className="text-sm text-gray-500">We reply within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-1">Visit Us</p>
                      <p className="text-lg font-bold">Sector 48, Sohna Road</p>
                      <p className="text-sm text-gray-500">Gurugram, Haryana 122018</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-light p-8 rounded-3xl border border-gray-100">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <MessageCircle size={20} className="text-brand-gold" />
                  Quick WhatsApp
                </h4>
                <p className="text-sm text-gray-600 mb-6">
                  Need a quick estimate? Send us your measurements and photos on WhatsApp for a faster response.
                </p>
                <a
                  href="https://wa.me/919876543210"
                  className="w-full bg-[#25D366] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  Chat Now
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-gray-200 border border-gray-100">
                <h3 className="text-3xl font-serif font-bold mb-8">Send an Inquiry</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Full Name</label>
                      <input
                        type="text"
                        required
                        className="w-full px-6 py-4 bg-brand-light border border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Phone Number</label>
                      <input
                        type="tel"
                        required
                        className="w-full px-6 py-4 bg-brand-light border border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Email Address</label>
                      <input
                        type="email"
                        required
                        className="w-full px-6 py-4 bg-brand-light border border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Service Type</label>
                      <select
                        className="w-full px-6 py-4 bg-brand-light border border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      >
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Luxury Mirrors</option>
                        <option>Custom Fabrication</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Your Message</label>
                    <textarea
                      rows={4}
                      required
                      className="w-full px-6 py-4 bg-brand-light border border-gray-200 rounded-xl focus:outline-none focus:border-brand-gold transition-colors resize-none"
                      placeholder="Tell us about your project requirements..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full md:w-auto bg-brand-dark text-white px-12 py-5 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-brand-gold transition-all group"
                  >
                    Send Message
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112239.11713054743!2d76.9619175!3d28.4594965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5b485471b4438!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          className="w-full h-full border-0 grayscale contrast-125"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-white animate-pulse">
            <MapPin size={24} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
