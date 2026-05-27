import React from 'react';
import { motion } from 'motion/react';
import { Gift, Heart } from 'lucide-react';

export default function GiftHouse() {
  const giftCategories = [
    { name: 'Greeting Cards', img: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=600' },
    { name: 'Birthday Gifts', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600' },
    { name: 'Soft Toys', img: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600' },
    { name: 'Decorative Items', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600' },
  ];

  return (
    <section id="gifts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Gift className="w-8 h-8 text-gold-accent" />
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-blue">
                The Gift House
              </h2>
            </div>
            <p className="text-gray-600 text-lg">
              Explore our wide variety of premium gifts, soft toys, greeting cards, and decorative home items perfect for any occasion.
            </p>
          </div>
          <div className="mt-8 md:mt-0">
             <a
              href="https://wa.me/917395994840?text=I'm%20looking%20for%20a%20gift..."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-soft-brown text-white px-6 py-3 rounded-full font-semibold hover:bg-amber-800 transition-colors"
            >
              <Heart className="w-5 h-5 fill-current" />
              Enquire About Gifts
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {giftCategories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-2xl font-serif font-bold text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.name}
                </h3>
                <div className="w-10 h-1 bg-gold-accent mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
