/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Map as MapIcon, Grid, List as ListIcon, Filter, X, MapPin, Building, ChevronDown, Heart } from 'lucide-react';
import { properties } from '../mockData';
import { Property } from '../types';
import { Link } from 'react-router-dom';

const Listings = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [priceRange, setPriceRange] = useState<number>(200000000); // Max price for filter
  const [showFilters, setShowFilters] = useState(false);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.location.area.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCity = selectedCity === 'All' || p.location.city === selectedCity;
      const matchesType = selectedType === 'All' || p.type === selectedType;
      const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
      const matchesPrice = p.price <= priceRange;
      
      return matchesSearch && matchesCity && matchesType && matchesStatus && matchesPrice;
    });
  }, [searchQuery, selectedCity, selectedType, selectedStatus, priceRange]);

  const cities = ['All', 'Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Multan', 'Faisalabad'];
  const types = ['All', 'House', 'Apartment', 'Plot', 'Commercial', 'Shop', 'Office'];
  const statuses = ['All', 'For Sale', 'For Rent'];

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Top Filter Bar */}
      <div className="bg-white border-b sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search area, project, or location..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-transparent focus:bg-white focus:border-emerald-500 rounded-xl outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition-colors md:hidden"
            >
              <Filter className="w-4 h-4" /> Filters
            </button>
            
            <div className="hidden md:flex gap-3">
               <select 
                 className="px-4 py-2.5 bg-gray-100 rounded-xl text-sm font-medium outline-none cursor-pointer"
                 value={selectedCity}
                 onChange={(e) => setSelectedCity(e.target.value)}
               >
                 {cities.map(c => <option key={c} value={c}>{c}</option>)}
               </select>
               <select 
                 className="px-4 py-2.5 bg-gray-100 rounded-xl text-sm font-medium outline-none cursor-pointer"
                 value={selectedType}
                 onChange={(e) => setSelectedType(e.target.value)}
               >
                 {types.map(t => <option key={t} value={t}>{t}</option>)}
               </select>
               <select 
                 className="px-4 py-2.5 bg-gray-100 rounded-xl text-sm font-medium outline-none cursor-pointer"
                 value={selectedStatus}
                 onChange={(e) => setSelectedStatus(e.target.value)}
               >
                 {statuses.map(s => <option key={s} value={s}>{s}</option>)}
               </select>
            </div>

            <div className="bg-gray-100 p-1 rounded-xl flex">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'map' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <MapIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {viewMode === 'grid' ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block w-72 shrink-0 space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Price Range</h3>
                <input 
                  type="range" 
                  min="5000000" 
                  max="200000000" 
                  step="5000000"
                  className="w-full accent-emerald-600"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>5M</span>
                  <span className="font-bold text-emerald-600">PKR {(priceRange / 10000000).toFixed(1)} Crore</span>
                  <span>20C</span>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4">Property Features</h3>
                <div className="space-y-3">
                  {['Parking Space', 'Electricity', 'Gas', 'Water', 'Fiber Optic', 'Gated Community'].map((f) => (
                    <label key={f} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 border-2 border-gray-200 rounded group-hover:border-emerald-500 transition-colors"></div>
                      <span className="text-gray-600 group-hover:text-gray-900 transition-colors">{f}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-emerald-600 rounded-2xl p-6 text-white text-center">
                 <h4 className="font-bold mb-2">Need Expert Advice?</h4>
                 <p className="text-xs text-emerald-100 mb-6">Our consultants help you close the best deals in Karachi & Lahore.</p>
                 <button className="bg-white text-emerald-600 text-sm font-bold w-full py-3 rounded-xl transition-transform active:scale-95">Contact Consultant</button>
              </div>
            </aside>

            {/* Results Grid */}
            <div className="flex-grow">
               <div className="flex justify-between items-center mb-6">
                 <h1 className="text-xl font-bold text-gray-900">
                   {filteredProperties.length} Properties found
                 </h1>
                 <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    Sort by: <span className="text-gray-900 cursor-pointer flex items-center gap-1">Newest <ChevronDown className="w-4 h-4" /></span>
                 </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {filteredProperties.map((prop) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={prop.id} 
                      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
                    >
                      <Link to={`/property/${prop.id}`} className="block relative h-56 overflow-hidden">
                        <img src={prop.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={prop.title} />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">Verified</span>
                          {prop.isFeatured && <span className="bg-amber-400 text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Featured</span>}
                        </div>
                      </Link>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                           <div className="text-2xl font-bold text-emerald-600">
                             PKR {(prop.price / 10000000).toFixed(1)} Crore
                           </div>
                           <button className="p-2 bg-gray-50 rounded-full hover:bg-rose-50 hover:text-rose-500 transition-colors">
                             <Heart className="w-5 h-5" />
                           </button>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">{prop.title}</h3>
                        <div className="flex items-center text-gray-400 text-xs mb-4 gap-1">
                          <MapPin className="w-3.5 h-3.5 " /> {prop.location.area}, {prop.location.city}
                        </div>
                        <div className="flex items-center gap-4 border-t border-gray-50 pt-4 text-xs font-semibold text-gray-600">
                            {prop.features.bedrooms && <span className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-lg"><Building className="w-3.5 h-3.5 opacity-60" /> {prop.features.bedrooms} Bed</span>}
                            <span className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-lg"><MapPin className="w-3.5 h-3.5 opacity-60" /> {prop.features.size} {prop.features.unit}</span>
                            <span className="ml-auto text-emerald-600 hover:underline"><Link to={`/property/${prop.id}`}>Details</Link></span>
                        </div>
                      </div>
                    </motion.div>
                 ))}
               </div>
            </div>
          </div>
        ) : (
          /* Map View Placeholder */
          <div className="h-[75vh] bg-white rounded-3xl shadow-lg relative overflow-hidden flex items-center justify-center border-4 border-white">
             <div className="absolute inset-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')] bg-cover"></div>
             <div className="relative z-10 text-center bg-white/90 backdrop-blur p-8 rounded-3xl shadow-2xl max-w-md mx-4">
                <MapPin className="w-16 h-16 text-emerald-600 mx-auto mb-6 animate-bounce" />
                <h2 className="text-2xl font-bold mb-4">Interactive Map View</h2>
                <p className="text-gray-600 mb-8">Ready to explore local amenities and price trends in real-time. In a real app, this would be a Google Map with markers.</p>
                <div className="flex flex-col gap-3">
                  {filteredProperties.slice(0, 3).map((p, i) => (
                    <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm hover:translate-x-1 transition-transform cursor-pointer border border-transparent hover:border-emerald-200">
                       <img src={p.images[0]} className="w-12 h-12 rounded-xl object-cover" />
                       <div className="text-left">
                         <div className="text-xs font-bold text-emerald-600">PKR {(p.price / 1e7).toFixed(1)} Crore</div>
                         <div className="text-[10px] text-gray-500 truncate w-40">{p.title}</div>
                       </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        )}
      </div>

      {/* Mobile Filter Modal */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            className="fixed inset-0 z-50 bg-white md:hidden overflow-y-auto"
          >
            <div className="p-6">
               <div className="flex justify-between items-center mb-8">
                 <h2 className="text-2xl font-bold">Filters</h2>
                 <button onClick={() => setShowFilters(false)} className="p-2 bg-gray-100 rounded-full">
                    <X className="w-6 h-6" />
                 </button>
               </div>

               <div className="space-y-8 pb-12">
                  <div>
                    <h3 className="font-bold mb-4">City</h3>
                    <div className="flex flex-wrap gap-2">
                       {cities.map(c => (
                         <button 
                          key={c}
                          onClick={() => setSelectedCity(c)}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCity === c ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                         >
                           {c}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold mb-4">Property Type</h3>
                    <div className="flex flex-wrap gap-2">
                       {types.map(t => (
                         <button 
                          key={t}
                          onClick={() => setSelectedType(t)}
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedType === t ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'}`}
                         >
                           {t}
                         </button>
                       ))}
                    </div>
                  </div>

                  <div>
                     <h3 className="font-bold mb-4">Price Range (PKR)</h3>
                     <input 
                      type="range" 
                      min="5000000" 
                      max="200000000" 
                      step="5000000"
                      className="w-full accent-emerald-600"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                    />
                    <div className="flex justify-between text-sm mt-2">
                      <span>5M</span>
                      <span className="font-bold text-emerald-600">PKR {(priceRange / 10000000).toFixed(1)} Crore</span>
                      <span>20C</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowFilters(false)}
                    className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200"
                  >
                    Apply Filters
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Listings;
