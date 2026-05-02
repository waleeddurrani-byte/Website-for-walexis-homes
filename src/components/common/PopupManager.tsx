/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, LayoutDashboard, MessageSquare, TrendingUp } from 'lucide-react';

const PopupManager = () => {
  const [activePopup, setActivePopup] = useState<'welcome' | 'exit' | 'leads' | null>(null);

  useEffect(() => {
    // First visit welcome popup
    const hasVisited = localStorage.getItem('walexis_visited');
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setActivePopup('welcome');
        localStorage.setItem('walexis_visited', 'true');
      }, 5000);
      return () => clearTimeout(timer);
    }

    // Exit intent logic
    const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 0 && !localStorage.getItem('walexis_exit_intent')) {
            setActivePopup('exit');
            localStorage.setItem('walexis_exit_intent', 'true');
        }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const close = () => setActivePopup(null);

  return (
    <AnimatePresence>
      {activePopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="relative bg-white rounded-[3rem] w-full max-w-lg overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)]"
          >
             {/* Banner Image / Design */}
             <div className={`h-32 p-8 flex items-center justify-between text-white ${activePopup === 'exit' ? 'bg-rose-600' : 'bg-emerald-600'}`}>
                {activePopup === 'welcome' && <Bell className="w-12 h-12 opacity-50" />}
                {activePopup === 'exit' && <TrendingUp className="w-12 h-12 opacity-50" />}
                {activePopup === 'leads' && <MessageSquare className="w-12 h-12 opacity-50" />}
                <button onClick={close} className="p-2 hover:bg-black/10 rounded-full transition-colors absolute top-4 right-4">
                   <X className="w-6 h-6" />
                </button>
             </div>

             <div className="p-10 pt-12 transform -translate-y-8 bg-white rounded-t-[3rem]">
                <h2 className="text-3xl font-black mb-4">
                   {activePopup === 'welcome' && "Get Exclusive Alerts"}
                   {activePopup === 'exit' && "Wait! Found a Deal?"}
                   {activePopup === 'leads' && "Need Free Consultation?"}
                </h2>
                <p className="text-gray-500 font-medium mb-8 leading-relaxed">
                   {activePopup === 'welcome' && "Be the first to hear about new properties in DHA and Bahria Town before they hit the general market."}
                   {activePopup === 'exit' && "Don't leave yet! See the latest discount offers and distressed sales in Lahore & Karachi."}
                   {activePopup === 'leads' && "Our market experts are here to guide you through legal paperwork and investment selection."}
                </p>

                <div className="space-y-4">
                   <input 
                     type="email" 
                     placeholder="Your Email Address" 
                     className="w-full bg-gray-50 border-2 border-transparent focus:border-emerald-500 rounded-2xl px-6 py-4 outline-none transition-all font-medium"
                   />
                   <button 
                     onClick={close}
                     className={`w-full text-white font-black py-4 rounded-2xl shadow-xl transition-all active:scale-95 text-lg ${activePopup === 'exit' ? 'bg-rose-600 shadow-rose-200' : 'bg-emerald-600 shadow-emerald-200'}`}
                   >
                     {activePopup === 'welcome' && "Get Alerts"}
                     {activePopup === 'exit' && "Show Top Deals"}
                     {activePopup === 'leads' && "Request Consultation"}
                   </button>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                   <LayoutDashboard className="w-4 h-4 text-emerald-500" />
                   Join 12,000+ Verified Buyers
                </div>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PopupManager;
