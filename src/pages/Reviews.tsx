import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: 'Amit Sharma',
      role: 'Homeowner, DLF Phase 5',
      content: 'Urban Glass did an incredible job with the LED mirrors in our bathrooms. The finish is premium and the installation was very professional. Highly recommended for luxury homes.',
      rating: 5,
      date: '2 months ago',
    },
    {
      name: 'Priya Malhotra',
      role: 'Interior Designer',
      content: 'As a designer, I need partners who understand precision. Urban Glass has consistently delivered high-quality glass partitions for my office projects in Cyber City.',
      rating: 5,
      date: '1 month ago',
    },
    {
      name: 'Vikram Singh',
      role: 'Owner, Boutique Hotel',
      content: 'We needed custom glass railings for our balcony. The team at Urban Glass provided several options and the final result is stunning. Very durable and safe.',
      rating: 5,
      date: '3 months ago',
    },
    {
      name: 'Sonal Gupta',
      role: 'Homeowner, M3M Golf Estate',
      content: 'The shower enclosures they installed are top-notch. No leaks, easy to clean, and the hardware feels very sturdy. Great service from start to finish.',
      rating: 5,
      date: '2 weeks ago',
    },
    {
      name: 'Rajesh Khanna',
      role: 'Facility Manager',
      content: 'Reliable and timely. We had a large office renovation and Urban Glass handled all the glass work seamlessly. Their toughened glass quality is excellent.',
      rating: 4,
      date: '4 months ago',
    },
    {
      name: 'Anjali Verma',
      role: 'Architect',
      content: 'I always recommend Urban Glass to my clients for their mirror needs. Their backlit mirrors are the best in Gurgaon. Excellent craftsmanship.',
      rating: 5,
      date: '5 months ago',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-brand-light px-6 md:px-12 lg:px-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">What Our <span className="text-brand-gold italic">Clients</span> Say</h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                We take pride in our work and our reputation in Gurugram. Here's why homeowners and professionals trust us with their glass needs.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-4xl font-bold text-brand-dark">4.9/5</span>
                  <div className="flex text-brand-gold">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <span className="text-sm text-gray-500 mt-1">Google Rating</span>
                </div>
                <div className="w-px h-12 bg-gray-200"></div>
                <div className="flex flex-col">
                  <span className="text-4xl font-bold text-brand-dark">500+</span>
                  <span className="text-sm text-gray-500 mt-1">Verified Reviews</span>
                </div>
              </div>
            </motion.div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-3xl"></div>
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative z-10">
                  <Quote size={48} className="text-brand-gold/20 mb-6" />
                  <p className="text-lg text-gray-700 italic mb-6">
                    "Urban Glass transformed our penthouse with their custom mirror work. The attention to detail was exceptional. They are truly the best in Gurgaon."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden">
                      <img src="https://i.pravatar.cc/100?img=32" alt="Client" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold">Sanjay Singhania</p>
                      <p className="text-sm text-gray-500">CEO, Tech Solutions</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="break-inside-avoid bg-brand-light p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex text-brand-gold">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={16}
                        fill={i <= review.rating ? 'currentColor' : 'none'}
                        className={i <= review.rating ? '' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{review.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                  <CheckCircle2 size={16} className="text-green-500 ml-auto" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-brand-dark text-white">
        <div className="container-custom text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <MessageSquare size={32} className="text-brand-gold" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Share Your Experience</h2>
            <p className="text-gray-400 mb-10">
              Already a client? We'd love to hear your feedback. Your reviews help us maintain our high standards and help others find quality glass solutions.
            </p>
            <a
              href="https://g.page/urbanglass-gurgaon/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-gold text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-brand-dark transition-all"
            >
              Review Us on Google
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
