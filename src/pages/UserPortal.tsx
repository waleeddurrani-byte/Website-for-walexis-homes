/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Heart, 
  Search, 
  Calendar, 
  ShieldCheck, 
  MapPin, 
  ArrowRight,
  MessageSquare,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { properties } from '../mockData';

const UserPortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="pt-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl max-w-md w-full border border-gray-100"
        >
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-emerald-100">
              <User className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black mb-2">Welcome Buyer</h1>
            <p className="text-gray-500 font-medium italic">"Shortlist properties, track inspections, and secure your dream home."</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
            <input type="email" placeholder="Email Address" required className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all" />
            <input type="password" placeholder="Password" required className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all" />
            <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-emerald-200 mt-4 active:scale-95 transition-transform">
              Login to Portal
            </button>
          </form>

          <p className="text-center mt-8 text-sm font-medium text-gray-400">
            New here? <span className="text-emerald-600 cursor-pointer hover:underline">Create a Buyer Account</span>
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <aside className="lg:w-80 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 text-center">
              <div className="w-24 h-24 rounded-full bg-gray-100 mx-auto mb-6 flex items-center justify-center text-gray-300">
                 <User className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-black">Waleed Durrani</h2>
              <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest mt-1">Verified Buyer</p>
              <div className="mt-8 space-y-2">
                 <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                   <Clock className="w-4 h-4" /> My Activities
                 </button>
                 <button onClick={() => setIsLoggedIn(false)} className="w-full text-rose-500 font-bold py-3 rounded-xl hover:bg-rose-50 transition-colors">
                   Logout
                 </button>
              </div>
            </div>

            <div className="bg-emerald-900 p-8 rounded-[2.5rem] text-white overflow-hidden relative group">
               <ShieldCheck className="w-24 h-24 absolute -right-6 -bottom-6 text-white/10 group-hover:scale-110 transition-transform" />
               <h3 className="text-xl font-bold mb-4 relative z-10">Safe Buying Shield</h3>
               <p className="text-sm text-emerald-100/70 mb-6 relative z-10 leading-relaxed italic">
                 "Our legal team has reviewed 100% of your saved properties for title clearance."
               </p>
               <button className="bg-white text-emerald-900 px-6 py-2 rounded-xl text-xs font-bold relative z-10">Learn More</button>
            </div>
          </aside>

          {/* Main Dashboard */}
          <div className="flex-grow space-y-12">
             {/* Saved Properties */}
             <section>
                <div className="flex justify-between items-end mb-8">
                   <div>
                      <h3 className="text-3xl font-black text-gray-900">Favorite Properties</h3>
                      <p className="text-gray-500 font-medium">Items you've shortlisted for viewing.</p>
                   </div>
                   <Link to="/listings" className="text-emerald-600 font-bold flex items-center gap-2 text-sm">Browse More <Search className="w-4 h-4" /></Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {properties.slice(0, 2).map((p) => (
                      <div key={p.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 flex p-4 gap-4 hover:shadow-xl transition-all group">
                         <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                            <img src={p.images[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                         </div>
                         <div className="flex-grow flex flex-col justify-center">
                            <h4 className="font-bold text-gray-900 line-clamp-1 group-hover:text-emerald-600 transition-colors">{p.title}</h4>
                            <p className="text-xs text-gray-400 font-medium flex items-center gap-1 mb-3"><MapPin className="w-3 h-3" /> {p.location.area}, {p.location.city}</p>
                            <div className="text-lg font-black text-emerald-600">PKR {(p.price / 1e7).toFixed(1)}C</div>
                         </div>
                      </div>
                   ))}
                </div>
             </section>

             {/* Inspections Status */}
             <section>
                <h3 className="text-3xl font-black text-gray-900 mb-8">Inspection Schedule</h3>
                <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden">
                   <table className="w-full text-left">
                      <thead className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
                         <tr>
                            <th className="px-8 py-4">Property</th>
                            <th className="px-8 py-4">Inspector</th>
                            <th className="px-8 py-4">Date</th>
                            <th className="px-8 py-4">Status</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                         <tr>
                            <td className="px-8 py-6 font-bold text-gray-900">Modern 1 Kanal Villa</td>
                            <td className="px-8 py-6 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px]"><ShieldCheck className="w-3 h-3" /></div> SafeCheck Pakistan</td>
                            <td className="px-8 py-6 text-sm">May 12, 2024</td>
                            <td className="px-8 py-6"><span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Pending</span></td>
                         </tr>
                         <tr>
                            <td className="px-8 py-6 font-bold text-gray-900">Luxury Apartment</td>
                            <td className="px-8 py-6 flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px]"><ShieldCheck className="w-3 h-3" /></div> QAD Experts</td>
                            <td className="px-8 py-6 text-sm">Apr 28, 2024</td>
                            <td className="px-8 py-6"><span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Completed</span></td>
                         </tr>
                      </tbody>
                   </table>
                </div>
                <div className="mt-8 flex justify-center">
                   <button className="bg-white border-2 border-dashed border-gray-200 text-gray-400 font-bold px-8 py-4 rounded-2xl hover:border-emerald-500 hover:text-emerald-500 transition-all flex items-center gap-2">
                     <Calendar className="w-5 h-5" /> Schedule New Inspection
                   </button>
                </div>
             </section>

             {/* Recommended for You */}
             <section className="bg-emerald-600 rounded-[3rem] p-12 text-white relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                   <div className="text-center md:text-left">
                      <h3 className="text-3xl font-black mb-4">Daily Property Pulse</h3>
                      <p className="text-emerald-100 opacity-80 font-medium italic">"3 new plots matched your search in DHA Phase 6 today."</p>
                   </div>
                   <button className="bg-white text-emerald-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-emerald-200">
                     View Matches <ArrowRight className="w-5 h-5" />
                   </button>
                </div>
             </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPortal;
