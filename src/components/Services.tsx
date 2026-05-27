import React from 'react';
import { services } from '../data';
import * as Icons from 'lucide-react';

export default function Services() {
  return (
    <section className="py-20 bg-primary-blue text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            Why Choose Us
          </h2>
          <div className="w-24 h-1 bg-gold-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = (Icons as any)[service.iconName] || Icons.CheckCircle;
            return (
              <div key={service.id} className="flex gap-4 items-start p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gold-accent/20 flex items-center justify-center text-gold-accent">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-blue-100/70">{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
