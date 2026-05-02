/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Building, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Share2, 
  Heart, 
  MessageCircle,
  ChevronRight,
  CheckCircle2,
  Calendar,
  Grid,
  Calculator,
  Search,
  Users,
  Clock
} from 'lucide-react';
import { properties, agents } from '../mockData';

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);
  const agent = agents.find(a => a.id === property?.agentId);
  const [activeImage, setActiveImage] = useState(0);
  const [stayMonths, setStayMonths] = useState(1);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showInspector, setShowInspector] = useState(false);
  const [offerPrice, setOfferPrice] = useState(property?.price || 0);
  const [isBargainingOpen, setIsBargainingOpen] = useState(false);
  const [showLegal, setShowLegal] = useState(false);

  if (!property) return <div className="pt-24 text-center">Property not found</div>;

  const isTerminated = agent ? agent.rating < 1.0 : false;

  const isRental = property.status === 'For Rent';

  // Calculator Logic
  const calcResults = property.rentalTerms ? {
    rent: property.rentalTerms.monthlyRent * stayMonths,
    security: property.rentalTerms.monthlyRent * property.rentalTerms.securityDepositMonths,
    commission: property.rentalTerms.monthlyRent * property.rentalTerms.agentCommissionMonths,
    total: (property.rentalTerms.monthlyRent * stayMonths) + 
           (property.rentalTerms.monthlyRent * property.rentalTerms.securityDepositMonths) + 
           (property.rentalTerms.monthlyRent * property.rentalTerms.agentCommissionMonths)
  } : null;

  const features = [
    'Central Heating', 'Air Conditioning', 'Lawn', 'Swimming Pool', 
    'Gated Community', '24/7 Security', 'Gas Connection', 'Modular Kitchen'
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6 font-medium">
          <Link to="/" className="hover:text-emerald-600">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/listings" className="hover:text-emerald-600">Properties</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 truncate">{property.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-video rounded-[2.5rem] overflow-hidden bg-gray-200 relative shadow-2xl shadow-gray-200"
              >
                <img 
                  src={property.images[activeImage]} 
                  className="w-full h-full object-cover" 
                  alt={property.title} 
                />
              </motion.div>
              <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                {property.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-32 h-24 shrink-0 rounded-2xl overflow-hidden border-4 transition-all ${activeImage === idx ? 'border-emerald-500 scale-105' : 'border-transparent opacity-70 border-gray-100'}`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Header Info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100"
            >
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div>
                   <div className="flex gap-2 mb-3">
                     <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase">{property.type}</span>
                     <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full uppercase">{property.status}</span>
                   </div>
                   <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 leading-tight">{property.title}</h1>
                   <div className="flex items-center text-gray-500 gap-1.5 font-medium">
                     <MapPin className="w-4 h-4 text-emerald-500" /> {property.location.address}, {property.location.area}, {property.location.city}
                   </div>
                </div>
                <div className="text-right">
                  <div className="text-emerald-600 text-3xl font-extrabold mb-1">
                    PKR {(property.price / 10000000).toFixed(1)} Crore
                  </div>
                  <div className="text-gray-400 text-xs font-bold uppercase tracking-widest italic">Est. Installment: PKR 450k/mo</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-gray-50">
                 {property.features.bedrooms && (
                   <div className="flex flex-col gap-1 items-center md:items-start">
                     <span className="text-gray-400 text-xs uppercase font-bold flex items-center gap-1.5"><Building className="w-3 h-3" /> Bedrooms</span>
                     <span className="text-lg font-bold">{property.features.bedrooms} Rooms</span>
                   </div>
                 )}
                 {property.features.bathrooms && (
                   <div className="flex flex-col gap-1 items-center md:items-start">
                     <span className="text-gray-400 text-xs uppercase font-bold flex items-center gap-1.5"><Grid className="w-3 h-3" /> Bathrooms</span>
                     <span className="text-lg font-bold">{property.features.bathrooms} Baths</span>
                   </div>
                 )}
                 <div className="flex flex-col gap-1 items-center md:items-start">
                   <span className="text-gray-400 text-xs uppercase font-bold flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Land Area</span>
                   <span className="text-lg font-bold">{property.features.size} {property.features.unit}</span>
                 </div>
                 <div className="flex flex-col gap-1 items-center md:items-start">
                    <span className="text-gray-400 text-xs uppercase font-bold flex items-center gap-1.5"><Calendar className="w-3 h-3" /> Published</span>
                    <span className="text-lg font-bold">2 days ago</span>
                 </div>
              </div>

                <div className="pt-8 space-y-6">
                  {isRental && (
                    <div className="border border-emerald-100 rounded-[2.5rem] overflow-hidden">
                      <button 
                         onClick={() => setShowCalculator(!showCalculator)}
                         className="w-full bg-emerald-50 p-8 flex items-center justify-between hover:bg-emerald-100/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Calculator className="w-7 h-7 text-emerald-600" />
                          <div className="text-left">
                            <h3 className="text-xl font-bold text-emerald-900">Rental Calculator</h3>
                            <p className="text-sm text-emerald-600/70 font-medium italic">Estimate your total stay cost inclusive of deposits.</p>
                          </div>
                        </div>
                        <Calendar className={`w-6 h-6 text-emerald-400 transition-transform ${showCalculator ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {showCalculator && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          className="p-8 bg-white space-y-6"
                        >
                          <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">Stay Duration</label>
                            <select 
                              value={stayMonths} 
                              onChange={(e) => setStayMonths(Number(e.target.value))}
                              className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all font-bold"
                            >
                               <option value={1}>1 Month (Trial)</option>
                               <option value={3}>3 Months (Short Term)</option>
                               <option value={6}>6 Months (Standard)</option>
                               <option value={12}>1 Year (Long Term)</option>
                               <option value={24}>2 Years (Institutional)</option>
                            </select>
                          </div>

                          {calcResults && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="bg-gray-50 p-4 rounded-2xl">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Base Rent</span>
                                <div className="text-lg font-black text-gray-900">PKR {calcResults.rent.toLocaleString()}</div>
                              </div>
                              <div className="bg-gray-50 p-4 rounded-2xl">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Security Deposit ({property.rentalTerms?.securityDepositMonths}m)</span>
                                <div className="text-lg font-black text-gray-900">PKR {calcResults.security.toLocaleString()}</div>
                              </div>
                              <div className="bg-gray-50 p-4 rounded-2xl">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Agent Commission ({property.rentalTerms?.agentCommissionMonths}m)</span>
                                <div className="text-lg font-black text-gray-900">PKR {calcResults.commission.toLocaleString()}</div>
                              </div>
                              <div className="bg-emerald-600 p-4 rounded-2xl border-2 border-white/20">
                                <span className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest">Initial Total</span>
                                <div className="text-xl font-black text-white">PKR {calcResults.total.toLocaleString()}</div>
                              </div>
                            </div>
                          )}
                          <p className="text-[10px] text-emerald-700/60 font-medium italic">* This is an estimate based on Walexis Standard Rental Rules. Individual agent charges may vary.</p>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* Bargaining / Make an Offer Section */}
                  <div className="bg-white border-2 border-emerald-500 border-dashed p-8 rounded-[2.5rem]">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                      <div className="flex items-center gap-4">
                        <div className="bg-emerald-100 p-4 rounded-2xl text-emerald-600">
                           <Clock className="w-8 h-8" />
                        </div>
                        <div>
                           <h3 className="text-xl font-black text-gray-900">Bargain Corner</h3>
                           <p className="text-emerald-600 text-sm font-bold">Limited time opportunity to offer your price.</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsBargainingOpen(!isBargainingOpen)}
                        className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-emerald-200 active:scale-95 transition-all"
                      >
                        {isBargainingOpen ? 'Cancel Offer' : 'Make an Offer'}
                      </button>
                    </div>

                    {isBargainingOpen && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-8 pt-8 border-t border-gray-100 space-y-6"
                      >
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                            <div>
                               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-3">Your Proposed Price (PKR)</label>
                               <div className="relative">
                                  <input 
                                    type="number" 
                                    value={offerPrice}
                                    onChange={(e) => setOfferPrice(Number(e.target.value))}
                                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-emerald-500 transition-all font-black text-2xl" 
                                  />
                                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 font-bold">PKR</div>
                               </div>
                            </div>
                            <button className="h-[64px] bg-gray-900 text-white font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-emerald-600 transition-all">
                               Send Offer to Agent <ChevronRight className="w-5 h-5" />
                            </button>
                         </div>
                         <p className="text-xs text-gray-400 font-medium italic">* Agents typically accept offers within 5-10% of the listed price. This offer is non-binding until legal papers are signed.</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Inspector & Legal Connect Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                      <ShieldCheck className="w-32 h-32 absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-emerald-600 p-2 rounded-xl">
                             <Search className="w-5 h-5" />
                          </div>
                          <h3 className="text-xl font-bold">Inspector Connect™</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed italic">
                          "Hire a certified inspector to check seepage, structure & papers with you."
                        </p>
                        <div className="bg-white/10 rounded-2xl p-4 mb-6 flex justify-between items-center group-hover:bg-white/20 transition-colors">
                           <span className="text-xs font-bold text-emerald-400">Service Fee</span>
                           <span className="font-black">PKR 5,000</span>
                        </div>
                        <button 
                          onClick={() => setShowInspector(true)}
                          className="bg-white text-gray-900 px-8 py-3 rounded-xl font-black text-xs flex items-center gap-3 active:scale-95 transition-all w-full"
                        >
                           <Users className="w-4 h-4" /> Request Inspector
                        </button>
                      </div>
                    </div>

                    <div className="bg-emerald-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                      <ShieldCheck className="w-32 h-32 absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform" />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-gray-900 p-2 rounded-xl">
                             <ShieldCheck className="w-5 h-5" />
                          </div>
                          <h3 className="text-xl font-bold">Legal Shield™</h3>
                        </div>
                        <p className="text-emerald-100 text-sm mb-6 leading-relaxed italic">
                          "Verify property titles and ownership hierarchy with our specialized legal team."
                        </p>
                        <div className="bg-white/10 rounded-2xl p-4 mb-6 flex justify-between items-center group-hover:bg-white/20 transition-colors">
                           <span className="text-xs font-bold text-white/70">Legal Fee</span>
                           <span className="font-black">PKR 10,000</span>
                        </div>
                        <button 
                          onClick={() => setShowLegal(true)}
                          className="bg-white text-emerald-600 px-8 py-3 rounded-xl font-black text-xs flex items-center gap-3 active:scale-95 transition-all w-full shadow-lg"
                        >
                           <ShieldCheck className="w-4 h-4" /> Request Legal Review
                        </button>
                      </div>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold mb-4">Description</h2>
                 <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                   {property.description}
                   {"\n\n"}This property offers the perfect blend of modern architecture and functional space. Strategically located near commercial hubs and parks, it represents a premium lifestyle choice for those valuing both tranquility and accessibility.
                 </p>
              </div>
            </motion.div>

            {/* Agent Reviews Section */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900">Agent Performance</h2>
                    <p className="text-gray-500 font-medium italic underline decoration-emerald-500/30">Community reviews and service quality rating.</p>
                  </div>
                  <div className="bg-emerald-600 text-white px-6 py-2 rounded-2xl font-black text-lg">
                    {agent?.rating} / 5.0
                  </div>
               </div>

               <div className="space-y-6">
                  {[
                    { user: 'Hassan Raza', text: 'Prompt response and very helpful during the negotiation phase.', rating: 5 },
                    { user: 'Saneeya Ali', text: 'The agent was professional, but the property visit was delayed twice.', rating: 3.5 },
                  ].map((review, i) => (
                    <div key={i} className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                       <div className="flex justify-between items-center mb-2">
                          <span className="font-bold text-gray-900">{review.user}</span>
                          <span className="text-orange-400 font-bold">★ {review.rating}</span>
                       </div>
                       <p className="text-gray-500 text-sm italic">"{review.text}"</p>
                    </div>
                  ))}
               </div>

               <div className="mt-8 p-6 bg-rose-50 border border-rose-100 rounded-3xl">
                  <h4 className="text-rose-700 font-black flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-4 h-4" /> Integrity Policy
                  </h4>
                  <p className="text-rose-600 text-xs font-medium leading-relaxed italic">
                    "Agents with a rating below 1.0 are automatically terminated from Walexis Homes to ensure quality. Agents can appeal with verified proof of dispute resolution within 14 days."
                  </p>
               </div>
            </div>

            {/* Features/Amenities */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
               <h2 className="text-xl font-bold mb-6">Amenities & Features</h2>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                 {features.map((f, i) => (
                   <div key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                     <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                     {f}
                   </div>
                 ))}
               </div>
            </div>

             {/* Location Map Placeholder */}
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
               <h2 className="text-xl font-bold mb-6">Location Map</h2>
               <div className="h-96 bg-gray-100 rounded-3xl overflow-hidden relative group">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-emerald-600 p-4 rounded-2xl shadow-xl shadow-emerald-500/20 flex flex-col items-center">
                       <MapPin className="w-10 h-10 text-white animate-pulse" />
                       <span className="text-white text-xs font-bold mt-2">Exact Location</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white p-4 rounded-2xl shadow-lg max-w-[200px] text-xs">
                     <p className="font-bold mb-1">Nearby Landmarks</p>
                     <ul className="text-gray-500 space-y-1">
                        <li>• DHA Mosque (500m)</li>
                        <li>• International School (1km)</li>
                        <li>• Medical Center (1.5km)</li>
                     </ul>
                  </div>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
             {/* Agent Card */}
             <div className="sticky top-24 space-y-6">
                <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-gray-100 relative overflow-hidden">
                   {isTerminated && (
                     <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-8 text-center bg-rose-50/50">
                        <div className="bg-rose-100 p-4 rounded-full mb-4">
                           <ShieldCheck className="w-12 h-12 text-rose-600" />
                        </div>
                        <h4 className="text-xl font-black text-rose-600 mb-2">Agent Terminated</h4>
                        <p className="text-gray-500 text-sm font-medium mb-6 italic leading-relaxed">This agent has been suspended due to ratings falling below 1.0.</p>
                        <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold text-xs active:scale-95 transition-all">
                           File an Appeal
                        </button>
                     </div>
                   )}
                   <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <img src={agent?.image} className="w-16 h-16 rounded-full object-cover" />
                        <div className="absolute -bottom-1 -right-1 bg-emerald-500 border-2 border-white p-1 rounded-full">
                          <ShieldCheck className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{agent?.name}</h4>
                        <p className="text-emerald-600 text-xs font-bold uppercase tracking-tighter">{agent?.agency}</p>
                        <div className="text-orange-400 text-xs font-bold">★ {agent?.rating} (124)</div>
                      </div>
                   </div>

                   <div className="space-y-3">
                      <a 
                        href={`tel:${agent?.phone}`}
                        className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-emerald-200"
                      >
                        <Phone className="w-5 h-5" />
                        Call Agent
                      </a>
                      <a 
                        href={`https://wa.me/${agent?.phone?.replace(/\s+/g, '')}?text=I'm%20interested%20in%20${encodeURIComponent(property.title)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full bg-[#25D366] text-white font-bold py-4 rounded-2xl hover:bg-opacity-90 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-green-200"
                      >
                        <MessageCircle className="w-5 h-5" />
                        WhatsApp Message
                      </a>
                   </div>
                </div>

                {/* Inquiry Form */}
                <div className="bg-gray-900 p-8 rounded-[2.5rem] shadow-2xl text-white">
                   <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                     <Mail className="w-5 h-5 text-emerald-500" />
                     Quick Inquiry
                   </h4>
                   <form className="space-y-4">
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Full Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-colors" placeholder="Enter your name" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Mobile Number</label>
                        <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-colors" placeholder="+92 XXX XXXXXXX" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-2">Message</label>
                        <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500 transition-colors resize-none" placeholder="I am interested in this property..." defaultValue={`I am interested in "${property.title}". Please contact me for details.`}></textarea>
                      </div>
                      <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-emerald-900/50">
                        Send Inquiry
                      </button>
                   </form>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <button className="flex-1 bg-white border border-gray-100 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-all">
                    <Heart className="w-5 h-5" /> Save
                  </button>
                  <button className="flex-1 bg-white border border-gray-100 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-100 transition-all">
                    <Share2 className="w-5 h-5" /> Share
                  </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
