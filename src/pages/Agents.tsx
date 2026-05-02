/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, MessageCircle, Phone, Globe, Star, MapPin, ChevronRight, Award } from 'lucide-react';
import { agents } from '../mockData';
import { Link } from 'react-router-dom';

const Agents = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <section className="bg-white border-b py-20 px-4 text-center">
         <div className="max-w-4xl mx-auto">
            <motion.div
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6"
            >
               <Award className="w-4 h-4" /> Trusted Professionals
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 tracking-tighter">
              Meet Our Top <span className="text-emerald-600">Rated Agents</span>
            </h1>
            <p className="text-gray-500 text-xl font-medium leading-relaxed italic">
              "We vet every agent for legal expertise, transparency, and market knowledge so you can invest with total peace of mind."
            </p>
         </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {agents.map((agent, idx) => (
              <motion.div 
                key={agent.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group flex flex-col md:flex-row gap-10 border border-transparent hover:border-emerald-100"
              >
                 <div className="md:w-1/3 flex flex-col items-center">
                    <div className="relative mb-6">
                       <img src={agent.image} className="w-40 h-40 rounded-[2rem] object-cover ring-8 ring-gray-50 group-hover:ring-emerald-50 transition-all duration-500" />
                       {agent.isVerified && (
                          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-2.5 rounded-2xl border-4 border-white shadow-lg">
                             <ShieldCheck className="w-5 h-5" />
                          </div>
                       )}
                    </div>
                    <div className="flex items-center gap-1.5 mb-2">
                       <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                       <span className="font-black text-lg">{agent.rating}</span>
                       <span className="text-gray-400 font-bold">({agent.reviewsCount})</span>
                    </div>
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Customer Rating</p>
                 </div>

                 <div className="md:w-2/3 flex flex-col">
                    <div className="mb-6">
                       <h2 className="text-3xl font-black text-gray-900 mb-1 leading-tight">{agent.name}</h2>
                       <p className="text-emerald-600 font-bold uppercase text-xs tracking-tighter italic">{agent.agency}</p>
                    </div>
                    
                    <p className="text-gray-500 mb-8 leading-relaxed font-medium">
                       {agent.bio}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                       <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                          <MapPin className="w-5 h-5 text-emerald-500" />
                          <div className="text-xs">
                             <div className="font-black text-gray-900">Primary Area</div>
                             <div className="text-gray-500">{agent.id === 'a1' ? 'DHA Lahore' : 'Clifton Karachi'}</div>
                          </div>
                       </div>
                       <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                          <Globe className="w-5 h-5 text-emerald-500" />
                          <div className="text-xs">
                             <div className="font-black text-gray-900">Experience</div>
                             <div className="text-gray-500">10+ Years</div>
                          </div>
                       </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-auto">
                       <button className="flex-grow bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-3 active:scale-95">
                          <Phone className="w-5 h-5" /> Call Now
                       </button>
                       <button className="flex-grow bg-emerald-50 text-emerald-700 font-bold py-4 rounded-2xl hover:bg-emerald-100 transition-all flex items-center justify-center gap-3 active:scale-95 group/wa">
                          <MessageCircle className="w-5 h-5" /> WhatsApp
                       </button>
                    </div>
                 </div>
              </motion.div>
           ))}
        </div>

        {/* Call to Action for Agents */}
        <section className="mt-32 relative">
           <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center text-white overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[50px] border-white rounded-full"></div>
              </div>
              <div className="relative z-10">
                 <h2 className="text-4xl md:text-5xl font-black mb-6">Are You a Real Estate Professional?</h2>
                 <p className="text-emerald-100 text-lg mb-12 max-w-2xl mx-auto opacity-90 font-medium italic">
                   "Join Pakistan's most trusted property portal and reach thousands of verified buyers in Lahore, Karachi, and Islamabad."
                 </p>
                 <Link to="/agent-portal" className="bg-white text-emerald-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-emerald-50 transition-all shadow-2xl flex items-center gap-3 w-fit mx-auto group">
                    Register as Partner Agency <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Agents;
