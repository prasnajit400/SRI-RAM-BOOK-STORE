import React from 'react';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-gold-accent" />
              <span className="font-serif font-bold text-xl text-white">
                SRI RAM <span className="text-gold-accent">BOOK STORE</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 text-center md:text-left max-w-xs">
              Your trusted local destination for educational supplies, competitive exam books, and premium gifts.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <a href="#home" className="hover:text-gold-accent transition-colors">Home</a>
              <a href="#categories" className="hover:text-gold-accent transition-colors">Categories</a>
              <a href="#gifts" className="hover:text-gold-accent transition-colors">Gifts</a>
              <a href="#gallery" className="hover:text-gold-accent transition-colors">Gallery</a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end text-sm">
            <p>&copy; {new Date().getFullYear()} Sri Ram Book Store.</p>
            <p className="mt-1">All rights reserved.</p>
            <p className="mt-4 text-xs text-gray-500">Designed with ❤️ for Sakhigopal</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
