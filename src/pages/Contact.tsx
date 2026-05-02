/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Send, Globe, Star } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Header */}
      <section className="w-full bg-white border-b py-20 px-4 text-center">
        <motion.div 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tighter">Get in <span className="text-emerald-600">Touch</span></h1>
          <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto italic">
            "Whether you're looking to buy, sell, or just need real estate advice, our team is always here to help you."
          </p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-3 gap-12 w-full">
         {/* Contact Methods */}
         <div className="space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
               <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:scale-110 transition-transform">
                  <Phone className="w-7 h-7" />
               </div>
               <h3 className="text-xl font-black mb-2">Call Us</h3>
               <p className="text-gray-400 text-sm font-medium mb-6 italic">24/7 Support for Investors</p>
               <div className="space-y-2 font-bold text-gray-900">
                  <p>+92 42 111 222 333</p>
                  <p>+92 300 123 4567</p>
               </div>
            </div>

            <div className="bg-emerald-990 bg-emerald-600 p-10 rounded-[2.5rem] shadow-xl text-white group hover:shadow-emerald-200 transition-all overflow-hidden relative">
               <MessageCircle className="w-32 h-32 absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform font-black" />
               <h3 className="text-xl font-black mb-6">WhatsApp Support</h3>
               <p className="text-emerald-100 text-sm mb-8 font-medium">Quick chat with our senior consultants for property valuation.</p>
               <button className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-black text-sm flex items-center gap-2">
                  Chat Now <Globe className="w-4 h-4" />
               </button>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-6">
               <div className="bg-orange-50 p-4 rounded-2xl">
                  <Star className="w-8 h-8 text-orange-400 fill-orange-400" />
               </div>
               <div>
                  <h4 className="font-black text-lg">5.0 Rating</h4>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Based on 1.2k Reviews</p>
               </div>
            </div>
         </div>

         {/* Contact Form */}
         <div className="lg:col-span-2 bg-white p-10 md:p-16 rounded-[3rem] shadow-sm border border-gray-100">
            <h2 className="text-3xl font-black mb-4">Send a Message</h2>
            <p className="text-gray-400 font-medium mb-10 italic underline decoration-emerald-500/30">Usually responds within 2 working hours.</p>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-6">
                  <div>
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3 px-1">Full Name</label>
                     <input type="text" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all font-medium" placeholder="Waleed Durrani" />
                  </div>
                  <div>
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3 px-1">Email Address</label>
                     <input type="email" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all font-medium" placeholder="waleed@example.com" />
                  </div>
                  <div>
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3 px-1">Reason for Contact</label>
                     <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all font-medium appearance-none">
                        <option>Buy Property</option>
                        <option>Sell Property</option>
                        <option>Commercial Investment</option>
                        <option>Legal Inquiry</option>
                        <option>Others</option>
                     </select>
                  </div>
               </div>
               <div className="space-y-6">
                  <div className="h-full flex flex-col">
                     <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3 px-1">Message Details</label>
                     <textarea className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all font-medium resize-none flex-grow" placeholder="Tell us more about what you are looking for..." rows={8}></textarea>
                  </div>
               </div>
               <div className="md:col-span-2">
                  <button className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-emerald-200 mt-4 flex items-center justify-center gap-3 active:scale-95 transition-all text-lg">
                     <Send className="w-5 h-5" /> Send Message Now
                  </button>
               </div>
            </form>
         </div>
      </div>

      {/* Map / Address */}
      <section className="w-full py-20 px-4">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
             <div className="lg:col-span-1 space-y-6 flex flex-col justify-center">
                <h3 className="text-3xl font-black">Our Headquarters</h3>
                <div className="flex items-start gap-4 text-gray-500 font-medium">
                   <MapPin className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
                   <p>Main Boulevard, Block K, DHA Phase 6, Lahore, Pakistan.</p>
                </div>
                <button className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                   Get Directions on Map <Globe className="w-4 h-4" />
                </button>
             </div>
             <div className="lg:col-span-3 h-96 bg-gray-100 rounded-[3rem] overflow-hidden border-8 border-white shadow-xl relative grayscale hover:grayscale-0 transition-all duration-1000">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="bg-emerald-600 p-4 rounded-2xl shadow-2xl">
                      <MapPin className="w-10 h-10 text-white animate-bounce" />
                   </div>
                </div>
             </div>
         </div>
      </section>
    </div>
  );
};

export default Contact;
