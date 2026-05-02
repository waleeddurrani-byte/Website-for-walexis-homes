/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Search, Tag } from 'lucide-react';
import { blogPosts } from '../mockData';
import { Link } from 'react-router-dom';

const Blog = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-20">
      {/* Blog Hero */}
      <section className="bg-emerald-900 py-20 px-4 mb-16 text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
         </div>
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black mb-6"
            >
              Walexis Market <span className="text-emerald-400">Insights</span>
            </motion.h1>
            <p className="text-emerald-100 text-lg md:text-xl font-medium max-w-2xl mx-auto opacity-80">
              Your source for Pakistani real estate trends, investment guides, and neighborhood spotlights.
            </p>
         </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-12">
          {blogPosts.map((post, idx) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="relative h-96 overflow-hidden">
                 <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                 <div className="absolute top-6 left-6 bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg">
                    {post.category}
                 </div>
              </div>
              <div className="p-8 md:p-12">
                 <div className="flex items-center gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                    <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(post.date).toLocaleDateString('en-PK', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
                 </div>
                 <h2 className="text-3xl md:text-4xl font-bold mb-6 group-hover:text-emerald-600 transition-colors leading-tight">
                   {post.title}
                 </h2>
                 <p className="text-gray-500 text-lg leading-relaxed mb-8">
                   {post.excerpt}
                 </p>
                 <button className="flex items-center gap-3 font-black text-gray-900 group-hover:gap-5 transition-all text-sm uppercase tracking-widest">
                   Continue Reading <ArrowRight className="w-5 h-5 text-emerald-600" />
                 </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-8">
           {/* Search & Newsletter */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6">Search Blog</h3>
              <div className="relative mb-8">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                 <input type="text" className="w-full bg-gray-50 border-transparent border-2 focus:border-emerald-500 rounded-2xl px-12 py-4 outline-none transition-all placeholder-gray-400 font-medium" placeholder="Search articles..." />
              </div>

              <div className="bg-emerald-900 rounded-3xl p-8 text-white relative overflow-hidden">
                 <div className="relative z-10">
                    <h4 className="text-2xl font-bold mb-4">Weekly Housing Pulse</h4>
                    <p className="text-emerald-200 text-sm mb-8 opacity-80">Get exclusive property alerts and market analysis directly in your inbox.</p>
                    <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 mb-4 outline-none text-white text-sm" />
                    <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-emerald-900">Subscribe</button>
                 </div>
              </div>
           </div>

           {/* Popular Categories */}
           <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6">Categories</h3>
              <div className="flex flex-wrap gap-2">
                 {['Investment Tips', 'Buying Guides', 'Legal Advice', 'Interiors', 'New Projects', 'Zoning Laws'].map((cat) => (
                   <button key={cat} className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl text-sm font-bold text-gray-500 transition-all border border-transparent hover:border-emerald-100 italic">
                      <Tag className="w-3 h-3" /> {cat}
                   </button>
                 ))}
              </div>
           </div>

           {/* Featured Ad placeholder */}
           <div className="rounded-[2.5rem] overflow-hidden relative group cursor-pointer shadow-xl">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent flex flex-col justify-end p-8 text-white">
                 <span className="bg-amber-400 text-gray-900 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase mb-4">Ad Spotlight</span>
                 <h4 className="text-2xl font-bold mb-2 leading-tight">Invest in DHA Phase 9 Prism</h4>
                 <p className="text-xs text-gray-300 mb-6">Plots starting from 85 Lacs. Secure your future home today.</p>
                 <Link to="/listings" className="text-emerald-400 font-bold flex items-center gap-2 text-sm">Learn More <ArrowRight className="w-4 h-4" /></Link>
              </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default Blog;
