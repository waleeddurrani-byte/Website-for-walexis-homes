/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Building, TrendingUp, ShieldCheck, Users, ArrowRight, Heart, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { properties, agents, blogPosts } from '../mockData';

const HomePage = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Luxury Home"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              🏡 WALEXIS HOMES
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-gray-200 font-light max-w-2xl mx-auto">
              Find More Than a Property — Find Your Place in Pakistan's Finest Neighborhoods.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-white/10 backdrop-blur-md p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center max-w-4xl mx-auto shadow-2xl border border-white/20"
          >
            <div className="flex-1 w-full px-6 py-4 flex items-center gap-3 border-b md:border-b-0 md:border-r border-white/20">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <input
                type="text"
                placeholder="Enter city, area (e.g. DHA Phase 6)"
                className="bg-transparent border-none outline-none w-full text-white placeholder-gray-300"
              />
            </div>
            <div className="flex-1 w-full px-6 py-4 flex items-center gap-3 border-b md:border-b-0 md:border-r border-white/20">
              <Building className="w-5 h-5 text-emerald-400" />
              <select className="bg-transparent border-none outline-none w-full text-white appearance-none">
                <option className="text-gray-900">All Types</option>
                <option className="text-gray-900">House</option>
                <option className="text-gray-900">Apartment</option>
                <option className="text-gray-900">Plot</option>
              </select>
            </div>
            <button className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 m-1">
              <Search className="w-5 h-5" />
              Search
            </button>
          </motion.div>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium">
             <Link to="/listings" className="text-emerald-400 border-b border-emerald-400 pb-0.5 hover:text-emerald-300 transition-colors">
               Explore Trending Projects in Lahore
             </Link>
             <span className="text-gray-500">•</span>
             <Link to="/listings" className="text-emerald-400 border-b border-emerald-400 pb-0.5 hover:text-emerald-300 transition-colors">
               Invest in Gwadar Special Economic Zone
             </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-emerald-500 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Verified Listings', val: '5k+', icon: <ShieldCheck className="text-emerald-600" /> },
              { label: 'Trusted Agents', val: '200+', icon: <Users className="text-emerald-600" /> },
              { label: 'Sold this Month', val: '450+', icon: <TrendingUp className="text-emerald-600" /> },
              { label: 'Happy Families', val: '12k+', icon: <Home className="text-emerald-600" /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold mb-1">{stat.val}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Properties</h2>
              <p className="text-gray-600">Handpicked premium listings in the most desirable areas.</p>
            </div>
            <Link to="/listings" className="hidden md:flex items-center gap-2 text-emerald-600 font-bold hover:gap-3 transition-all">
              View All <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.filter(p => p.isFeatured).map((prop) => (
               <Link to={`/property/${prop.id}`} key={prop.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group block">
                <div className="relative h-64 overflow-hidden">
                  <img src={prop.images[0]} alt={prop.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {prop.status}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white transition-colors cursor-pointer group/heart">
                    <Heart className="w-5 h-5 group-hover/heart:text-rose-500 group-hover/heart:fill-rose-500" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-2xl font-bold text-emerald-600 mb-2">
                    PKR {(prop.price / 10000000).toFixed(1)} Crore
                  </div>
                  <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-emerald-600 transition-colors">{prop.title}</h3>
                  <div className="flex items-center text-gray-500 text-sm gap-1 mb-4">
                    <MapPin className="w-4 h-4" />
                    {prop.location.area}, {prop.location.city}
                  </div>
                  <div className="flex border-t border-gray-100 pt-4 justify-between text-gray-600 text-sm font-medium">
                    {prop.features.bedrooms && <span className="flex items-center gap-1.5"><Building className="w-4 h-4 opacity-50" /> {prop.features.bedrooms} Beds</span>}
                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 opacity-50" /> {prop.features.size} {prop.features.unit}</span>
                  </div>
                </div>
               </Link>
            ))}
          </div>
        </div>
      </section>

       {/* Map View Promo */}
      <section className="py-24 bg-white overflow-hidden">
         <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gray-900 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
               <div className="relative z-10 lg:w-1/2">
                  <span className="text-emerald-500 font-bold tracking-widest uppercase text-sm mb-4 block">New Experience</span>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    Explore Properties on an <span className="text-emerald-500">Interactive Map</span>
                  </h2>
                  <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                    View nearby amenities like mosques, parks, and top schools while you browse. Our visual search makes finding the perfect location easier than ever.
                  </p>
                  <Link to="/listings" className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold inline-flex items-center gap-3 hover:bg-emerald-500 hover:text-white transition-all">
                    Open Map Search <Search className="w-5 h-5" />
                  </Link>
               </div>
               <div className="lg:w-1/2 relative h-96 lg:h-[500px] w-full rounded-3xl overflow-hidden border-8 border-white/5">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-emerald-600 p-6 rounded-full animate-pulse shadow-2xl shadow-emerald-500/50">
                      <MapPin className="w-12 h-12 text-white" />
                    </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Agents Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Work with Trusted Professionals</h2>
          <p className="text-gray-600 max-w-2xl mx-auto italic font-medium">"Our verified agents ensure transparent deals and zero hidden costs."</p>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {agents.map((agent) => (
             <div key={agent.id} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-lg transition-all group border border-transparent hover:border-emerald-100">
               <div className="relative mb-6 mx-auto w-32 h-32">
                 <img src={agent.image} className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform" />
                 {agent.isVerified && (
                    <div className="absolute bottom-1 right-1 bg-emerald-500 p-1.5 rounded-full border-4 border-white">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                 )}
               </div>
               <h3 className="text-lg font-bold mb-1">{agent.name}</h3>
               <p className="text-emerald-600 text-sm font-medium mb-4">{agent.agency}</p>
               <div className="flex justify-center items-center gap-1 text-sm text-gray-500 mb-6">
                 <span className="text-orange-400 font-bold tracking-tighter">★ {agent.rating}</span>
                 <span>({agent.reviewsCount} Reviews)</span>
               </div>
               <Link to={`/agents/${agent.id}`} className="block text-center border-2 border-gray-100 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-900 hover:text-white transition-all">
                 View Profile
               </Link>
             </div>
           ))}
           {/* CTA to Agent Portal */}
           <div className="bg-emerald-600 p-8 rounded-3xl flex flex-col justify-center items-center text-center text-white">
              <Users className="w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Start Selling?</h3>
              <p className="text-emerald-100 text-sm mb-8">Join Pakistan's fastest growing real estate network today.</p>
              <Link to="/agent-portal" className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors w-full">
                Register as Agent
              </Link>
           </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Real Estate Insights</h2>
              <p className="text-gray-500">Latest news, trends, and investment advice in Pakistan.</p>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {blogPosts.map((post) => (
                <div key={post.id} className="flex flex-col md:flex-row gap-8 group">
                   <div className="md:w-1/2 aspect-video md:aspect-square rounded-3xl overflow-hidden">
                      <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                   </div>
                   <div className="md:w-1/2 flex flex-col justify-center">
                      <span className="text-emerald-600 font-bold text-sm mb-3">{post.category}</span>
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-600 transition-colors">{post.title}</h3>
                      <p className="text-gray-600 mb-6 line-clamp-2 text-sm leading-relaxed">{post.excerpt}</p>
                      <Link to="/blog" className="text-gray-900 font-bold inline-flex items-center gap-2 hover:gap-3 transition-all">
                        Read Story <ArrowRight className="w-4 h-4" />
                      </Link>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Find Your <br />Dream Property?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/listings" className="bg-white text-emerald-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl">
               Start Searching Now
             </Link>
             <Link to="/agent-portal" className="bg-emerald-700 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-emerald-800 transition-all border border-emerald-500/30">
               List Your Property
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
