import React from 'react';
import { motion } from 'motion/react';
import { categories } from '../data';
import * as Icons from 'lucide-react';

export default function Categories() {
  return (
    <section id="categories" className="py-20 bg-cream-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-blue mb-4">
            Our Categories
          </h2>
          <div className="w-24 h-1 bg-gold-accent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Browse our extensive collection of books, supplies, and gifts tailored for every need.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = (Icons as any)[category.iconName] || Icons.Book;
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-primary-blue group-hover:text-white transition-colors duration-300">
                  <Icon className="w-8 h-8 text-primary-blue group-hover:text-gold-accent transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-blue transition-colors">
                  {category.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
