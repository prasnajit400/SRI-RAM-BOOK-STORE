import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Categories', href: '#categories' },
    { name: 'Gifts', href: '#gifts' },
    { name: 'Featured', href: '#featured' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary-blue text-white shadow-lg py-3' : 'bg-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-gold-accent" />
            <span className="font-serif font-bold text-xl md:text-2xl tracking-tight">
              SRI RAM <span className="text-gold-accent">BOOK STORE</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-gold-accent transition-colors ${
                  isScrolled ? 'text-gray-100' : 'text-gray-100'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/917395994840"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-accent text-primary-blue px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-colors shadow-md"
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold-accent focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-primary-blue absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-gold-accent hover:bg-blue-900 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/917395994840"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center mt-4 bg-gold-accent text-primary-blue px-3 py-3 rounded-md font-bold hover:bg-yellow-400 transition-colors"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
