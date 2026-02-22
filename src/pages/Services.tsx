import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Home as HomeIcon, Building2, Sparkles, Ruler, Hammer, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      id: 'residential',
      title: 'Residential Solutions',
      icon: <HomeIcon size={24} />,
      desc: 'Enhance your home with elegant glass features that maximize light and space.',
      items: [
        'Luxury Wall Mirrors',
        'Shower Enclosures',
        'Glass Railings',
        'Kitchen Splashbacks',
        'Wardrobe Glass',
        'Sliding Glass Doors',
      ],
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: 'commercial',
      title: 'Commercial & Office',
      icon: <Building2 size={24} />,
      desc: 'Create professional, open-concept workspaces with high-performance glass partitions.',
      items: [
        'Office Partitions',
        'Glass Storefronts',
        'Conference Room Glass',
        'Acoustic Glass Walls',
        'Glass Doors & Hardware',
        'Frosted & Privacy Glass',
      ],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    },
    {
      id: 'specialized',
      title: 'Specialized Fabrication',
      icon: <Sparkles size={24} />,
      desc: 'Custom glass solutions for unique architectural requirements and decorative needs.',
      items: [
        'LED Backlit Mirrors',
        'Toughened Glass',
        'Laminated Safety Glass',
        'Etched & Patterned Glass',
        'Bent/Curved Glass',
        'Glass Furniture Tops',
      ],
      image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=1000',
    },
  ];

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
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Our Premium <span className="text-brand-gold italic">Services</span></h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              We provide end-to-end glass and mirror solutions for residential and commercial projects across Gurugram. From design to installation, we handle it all with precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-32">
            {serviceCategories.map((category, index) => (
              <div key={category.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center">
                      {category.icon}
                    </div>
                    <h2 className="text-3xl font-serif font-bold">{category.title}</h2>
                  </div>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {category.desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {category.items.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 size={18} className="text-brand-gold shrink-0" />
                        <span className="text-gray-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-brand-dark text-white px-8 py-4 rounded-full font-bold hover:bg-brand-gold transition-all"
                  >
                    Inquire About {category.title}
                    <ArrowRight size={20} />
                  </Link>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding bg-brand-light">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Seamless Process</h2>
            <p className="text-gray-600">How we bring your vision to life, step by step.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Ruler />, title: 'Measurement', desc: 'Precise on-site measurements by our technical team.' },
              { icon: <Sparkles />, title: 'Design', desc: 'Custom design and material selection for your needs.' },
              { icon: <Hammer />, title: 'Fabrication', desc: 'High-precision cutting and toughening in our facility.' },
              { icon: <Truck />, title: 'Installation', desc: 'Safe delivery and expert installation by our pros.' },
            ].map((step, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-brand-gold rounded-[40px] p-12 md:p-20 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rounded-full"></div>
              <div className="absolute bottom-10 right-10 w-60 h-60 border-4 border-white rounded-full"></div>
            </div>
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Have a Custom Requirement?</h2>
              <p className="text-xl mb-12 opacity-90">
                We specialize in bespoke glass solutions that other providers might find challenging. Let's discuss your unique project.
              </p>
              <Link
                to="/contact"
                className="bg-white text-brand-gold px-12 py-5 rounded-full font-bold text-lg hover:bg-brand-dark hover:text-white transition-all inline-block"
              >
                Contact Our Experts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
