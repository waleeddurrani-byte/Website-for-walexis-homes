/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Users, Award, TrendingUp, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-white py-24 px-4 overflow-hidden relative">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
            >
               <span className="text-emerald-600 font-black uppercase text-xs tracking-widest mb-6 block">Our Legacy</span>
               <h1 className="text-4xl md:text-7xl font-black mb-8 leading-tight tracking-tighter">
                  Redefining Real Estate in <span className="text-emerald-600">Pakistan.</span>
               </h1>
               <p className="text-gray-500 text-lg md:text-xl font-medium italic mb-10 leading-relaxed">
                  "At Walexis Homes, we don't just sell property; we build trust through transparency, legal integrity, and localized market intelligence."
               </p>
               <div className="flex gap-12">
                  <div>
                     <div className="text-4xl font-black text-gray-900 mb-1">12k+</div>
                     <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Happy Clients</div>
                  </div>
                  <div>
                     <div className="text-4xl font-black text-gray-900 mb-1">850M+</div>
                     <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Revenue Generated</div>
                  </div>
               </div>
            </motion.div>
            <div className="relative">
               <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative z-10 gallery-glow">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
               </div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-emerald-100 rounded-full animate-spin-slow opacity-20"></div>
            </div>
         </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-4 bg-emerald-600 text-white">
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center">
               <ShieldCheck className="w-16 h-16 mx-auto mb-6 text-emerald-200" />
               <h3 className="text-2xl font-black mb-4">Unmatched Integrity</h3>
               <p className="text-emerald-100 font-medium leading-relaxed italic">"Every listing is verified for ownership titles and development NOCs before appearing on our portal."</p>
            </div>
            <div className="text-center">
               <Target className="w-16 h-16 mx-auto mb-6 text-emerald-200" />
               <h3 className="text-2xl font-black mb-4">Precision Search</h3>
               <p className="text-emerald-100 font-medium leading-relaxed italic">"Our map-based visualization and neighborhood filters help you find the needle in the haystack."</p>
            </div>
            <div className="text-center">
               <Users className="w-16 h-16 mx-auto mb-6 text-emerald-200" />
               <h3 className="text-2xl font-black mb-4">Client First</h3>
               <p className="text-emerald-100 font-medium leading-relaxed italic">"From direct WhatsApp connects to expert legal consultancy, we provide end-to-end investment support."</p>
            </div>
         </div>
      </section>

      {/* Team / Founder Info */}
      <section className="py-24 px-4 bg-white">
         <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2 aspect-square rounded-[3rem] overflow-hidden shadow-xl">
               <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
            </div>
            <div className="md:w-1/2">
               <span className="text-emerald-600 font-black uppercase text-xs tracking-widest mb-4 block">Meet the Founder</span>
               <h2 className="text-4xl font-black mb-6">Waleed Durrani</h2>
               <p className="text-gray-500 font-medium italic mb-8 leading-relaxed">
                  "Real estate in Pakistan has long been plagued by ambiguity. I founded Walexis Homes to bridge the gap between aspirational buyers and verified properties using modern technology and strict verification protocols."
               </p>
               <div className="flex gap-4">
                  <Award className="w-10 h-10 text-orange-400 shrink-0" />
                  <p className="text-sm font-bold text-gray-900 py-1">Winner: Best Real Estate Startup 2024 (Pakistan Tech Awards)</p>
               </div>
            </div>
         </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 px-4 bg-gray-50">
         <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-black mb-4 tracking-tighter">Our Core <span className="text-emerald-600">Values</span></h2>
            <p className="text-gray-400 font-medium italic">What drives every deal at Walexis Homes.</p>
         </div>
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
               { title: 'Transparency', desc: 'No hidden commissions. No fake listings. Just pure data.', icon: <TrendingUp /> },
               { title: 'Community', desc: 'We invest back into the neighborhoods we sell in.', icon: <Users /> },
               { title: 'Excellence', desc: 'Crafting premium experiences for every buyer level.', icon: <Award /> },
               { title: 'Reliability', desc: '24/7 dedicated support for our international clients.', icon: <ShieldCheck /> },
               { title: 'Innovation', desc: 'Pioneering AI and Map search in the local market.', icon: <Target /> },
               { title: 'Empathy', desc: 'We understand that a home is more than an investment.', icon: <Heart /> },
            ].map((v, i) => (
               <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group border border-transparent hover:border-emerald-100">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                     {React.isValidElement(v.icon) && React.cloneElement(v.icon as React.ReactElement<{ className?: string }>, { className: 'w-6 h-6' })}
                  </div>
                  <h4 className="text-xl font-black mb-4">{v.title}</h4>
                  <p className="text-gray-400 text-sm font-medium leading-relaxed italic">{v.desc}</p>
               </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default About;
