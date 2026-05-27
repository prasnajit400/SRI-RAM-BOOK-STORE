import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000"
          alt="Modern Bookstore"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-blue/80 mix-blend-multiply"></div>
        {/* Additional gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/90 via-primary-blue/40 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center gap-4 text-gold-accent text-sm md:text-base font-medium mb-6 tracking-widest uppercase"
        >
          <span>Knowledge</span> • <span>Creativity</span> • <span>Gifts</span> • <span>Learning</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
        >
          Your One-Stop Destination For <span className="text-gold-accent">Books & Gifts</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light"
        >
          School Books, Competitive Exam Books, Novels, Stationery & Premium Gift Items
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="#categories"
            className="group flex items-center justify-center gap-2 bg-gold-accent text-primary-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-400 transition-all shadow-xl hover:shadow-yellow-500/20"
          >
            Explore Books
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://wa.me/917395994840"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary-blue transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Contact Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
