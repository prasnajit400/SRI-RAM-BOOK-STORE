/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import GiftHouse from './components/GiftHouse';
import FeaturedProducts from './components/FeaturedProducts';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-white font-sans text-gray-900 selection:bg-gold-accent selection:text-primary-blue">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <GiftHouse />
        <FeaturedProducts />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
