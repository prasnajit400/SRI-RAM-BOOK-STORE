import React from 'react';
import { motion } from 'motion/react';
import { featuredProducts } from '../data';
import { MessageCircle, Star } from 'lucide-react';

export default function FeaturedProducts() {
  return (
    <section id="featured" className="py-20 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-blue mb-4">
            Featured Products
          </h2>
          <div className="w-24 h-1 bg-gold-accent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Our most popular and highly recommended items, from competitive exam preparation materials to premium stationery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col group border border-gray-100/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                {product.isBestseller && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                    <Star className="w-3 h-3 fill-current" /> Bestseller
                  </div>
                )}
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-gold-accent uppercase tracking-wider mb-2 block">
                    {product.category}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-gray-900 leading-snug mb-4 group-hover:text-primary-blue transition-colors">
                    {product.name}
                  </h3>
                </div>
                <a
                  href={`https://wa.me/917395994840?text=Hi,%20I'm%20interested%20in%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-50 text-green-700 px-4 py-2.5 rounded-lg font-medium hover:bg-green-600 hover:text-white transition-colors border border-green-200 hover:border-green-600"
                >
                  <MessageCircle className="w-4 h-4" />
                  Inquire on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
