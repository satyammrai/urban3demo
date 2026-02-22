import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Star, Shield, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Interior with Glass"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="container-custom relative z-10 text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 bg-brand-gold text-white text-xs font-bold uppercase tracking-widest mb-6 rounded-sm">
              Gurugram's Premier Glass Experts
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-8">
              Transforming Spaces with <span className="italic text-brand-gold">Architectural Glass</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
              From luxury residential mirrors to high-performance commercial partitions, we bring precision, elegance, and durability to every project in Gurugram.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-brand-gold text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white hover:text-brand-dark transition-all group"
              >
                Get a Free Consultation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
              >
                Explore Collection
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* The Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">The Urban Glass Process</h2>
            <p className="text-gray-600">We've refined our workflow to ensure every project is delivered with perfection, from initial concept to final installation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Consultation & Design',
                desc: 'We meet at your site to understand your vision, take measurements, and suggest the best glass solutions.',
              },
              {
                step: '02',
                title: 'Precision Fabrication',
                desc: 'Our expert craftsmen use state-of-the-art machinery to cut, polish, and toughen your glass to exact specs.',
              },
              {
                step: '03',
                title: 'Expert Installation',
                desc: 'Our trained installation team ensures a seamless, safe, and clean setup at your Gurugram property.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative p-8 border border-gray-100 rounded-2xl hover:shadow-xl hover:border-brand-gold/20 transition-all group"
              >
                <span className="text-6xl font-serif font-bold text-gray-50 absolute -top-6 -left-2 z-0 group-hover:text-brand-gold/5 transition-colors">
                  {item.step}
                </span>
                <div className="relative z-10">
                  <h3 className="text-xl font-serif font-bold mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section className="section-padding bg-brand-light">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Premium Collection</h2>
              <p className="text-gray-600">Explore our wide range of glass and mirror solutions designed for modern living and professional workspaces.</p>
            </div>
            <Link to="/services" className="text-brand-gold font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Services <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Luxury Mirrors',
                img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
                category: 'Residential',
              },
              {
                title: 'Glass Partitions',
                img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
                category: 'Commercial',
              },
              {
                title: 'Shower Enclosures',
                img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
                category: 'Residential',
              },
              {
                title: 'Toughened Glass',
                img: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&q=80&w=800',
                category: 'Architectural',
              },
              {
                title: 'LED Backlit Mirrors',
                img: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=800',
                category: 'Specialized',
              },
              {
                title: 'Glass Railings',
                img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
                category: 'Residential',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative h-[400px] overflow-hidden rounded-2xl cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2 block">
                    {item.category}
                  </span>
                  <h3 className="text-white text-2xl font-serif font-bold mb-4">{item.title}</h3>
                  <div className="w-12 h-1 bg-brand-gold transition-all duration-300 group-hover:w-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Why Architects and Homeowners Trust Us</h2>
              <div className="space-y-8">
                {[
                  {
                    icon: <Shield className="text-brand-gold" />,
                    title: 'Uncompromising Quality',
                    desc: 'We use only the highest grade toughened and laminated glass, sourced from leading manufacturers.',
                  },
                  {
                    icon: <Clock className="text-brand-gold" />,
                    title: 'Timely Delivery',
                    desc: 'Our streamlined production process ensures your project stays on schedule, every single time.',
                  },
                  {
                    icon: <Users className="text-brand-gold" />,
                    title: 'Expert Craftsmanship',
                    desc: 'Our team has over 15 years of experience in complex glass installations across DLF and M3M properties.',
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="w-12 h-12 bg-brand-gold/10 rounded-xl flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000"
                  alt="Glass Installation"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-brand-dark text-white p-8 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <div className="flex text-brand-gold">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <p className="font-bold">500+ Happy Clients</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm italic">"The best glass service in Gurgaon. Period."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 -skew-x-12 translate-x-1/4"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Ready to Elevate Your Space?</h2>
            <p className="text-xl text-gray-400 mb-12">
              Join hundreds of homeowners and businesses in Gurugram who trust Urban Glass for their premium needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/contact"
                className="bg-brand-gold text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all"
              >
                Request a Quote
              </Link>
              <a
                href="https://wa.me/919876543210"
                className="bg-transparent border-2 border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
