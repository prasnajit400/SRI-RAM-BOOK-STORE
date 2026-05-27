import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, type: 'spring' }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="relative group">
        <a
          href="https://wa.me/917395994840"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-full shadow-2xl hover:bg-green-600 transition-colors hover:scale-110 transform duration-300"
          aria-label="Order on WhatsApp"
        >
          <MessageCircle className="w-8 h-8 text-white" />
        </a>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-white text-gray-800 text-sm font-semibold rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Order Books on WhatsApp
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-2 h-2 bg-white transform rotate-45"></div>
        </div>
      </div>
    </motion.div>
  );
}
