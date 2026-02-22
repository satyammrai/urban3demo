import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm">
              <span className="text-brand-dark font-serif font-bold text-xl">U</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg leading-none tracking-tight">URBAN GLASS</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold">Premium Solutions</span>
            </div>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Elevating spaces across Gurugram with premium architectural glass and luxury mirror solutions. Crafted for those who appreciate the finer details.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold transition-all">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-gray-400 text-sm">
            <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Our Services</Link></li>
            <li><Link to="/reviews" className="hover:text-brand-gold transition-colors">Client Reviews</Link></li>
            <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6">Services</h4>
          <ul className="flex flex-col gap-4 text-gray-400 text-sm">
            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Residential Glass</Link></li>
            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Commercial Partitions</Link></li>
            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Luxury Mirrors</Link></li>
            <li><Link to="/services" className="hover:text-brand-gold transition-colors">Custom Fabrication</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold mb-6">Contact Info</h4>
          <ul className="flex flex-col gap-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-brand-gold shrink-0" />
              <span>Sector 48, Sohna Road, Gurugram, Haryana 122018</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-brand-gold shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-brand-gold shrink-0" />
              <span>info@urbanglass.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} Urban Glass. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
