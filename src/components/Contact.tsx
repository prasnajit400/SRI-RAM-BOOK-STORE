import React from 'react';
import { MapPin, Phone, Clock, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-cream-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-blue mb-4">
            Visit Us
          </h2>
          <div className="w-24 h-1 bg-gold-accent mx-auto rounded-full mb-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Contact Details */}
          <div className="lg:col-span-2 bg-primary-blue text-white p-10 flex flex-col justify-center">
            <h3 className="text-3xl font-serif font-bold mb-8 text-gold-accent">Contact Details</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-gold-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Our Location</h4>
                  <p className="text-blue-100">Gate Bazar, Sakhigopal<br />Puri, Odisha, India</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-gold-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Phone & WhatsApp</h4>
                  <p className="text-blue-100 flex flex-col gap-1">
                    <a href="tel:+917395994840" className="hover:text-gold-accent transition-colors">+91 7395994840</a>
                    <a href="tel:+918117017831" className="hover:text-gold-accent transition-colors">+91 8117017831</a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-gold-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Opening Hours</h4>
                  <p className="text-blue-100">Everyday: 9:30 AM – 10:30 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a
                href="https://wa.me/917395994840"
                 target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors shadow-lg hover:shadow-green-500/25"
              >
                <MessageSquare className="w-6 h-6" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Google Map */}
          <div className="lg:col-span-3 min-h-[400px] bg-gray-200 relative group">
            {/* Embedded Google Map */}
            <iframe
              src="https://maps.google.com/maps?q=SRI%20RAM%20BOOK%20STORE%20AND%20GIFT%20HOUSE,%20Gate%20Bazar,%20Sakhigopal,%20Puri&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[400px] border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            {/* Get Directions Button Over Map */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center pointer-events-none">
              <a
                href="https://maps.app.goo.gl/Vneo19NrRQvVuLgu9"
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto flex items-center gap-2 bg-white text-primary-blue px-6 py-3 rounded-full font-bold shadow-xl hover:bg-gray-50 hover:scale-105 transition-all border border-gray-100"
              >
                <MapPin className="w-5 h-5 text-gold-accent" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
