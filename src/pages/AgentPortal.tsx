/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  PlusCircle, 
  MessageSquare, 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const AgentPortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'listings' | 'leads'>('dashboard');

  if (!isLoggedIn) {
    return (
      <div className="pt-24 min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-emerald-900/10 max-w-xl w-full border border-gray-100"
        >
          <div className="text-center mb-10">
             <div className="bg-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
               <Wallet className="w-8 h-8 text-white" />
             </div>
             <h1 className="text-3xl font-bold mb-3">Agent Portal</h1>
             <p className="text-gray-500 font-medium">Earn more with Walexis Homes. Register to access your performance dashboard and manage leads.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
             <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2 px-1">Agency / Full Name</label>
                  <input type="text" required className="w-full bg-gray-50 border-transparent border-2 focus:border-emerald-500 rounded-2xl px-6 py-4 outline-none transition-all placeholder-gray-400 font-medium" placeholder="Hazir Realtors" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2 px-1">Official Email</label>
                  <input type="email" required className="w-full bg-gray-50 border-transparent border-2 focus:border-emerald-500 rounded-2xl px-6 py-4 outline-none transition-all placeholder-gray-400 font-medium" placeholder="agent@agency.pk" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2 px-1">Commission Agreement</label>
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-start gap-3">
                     <AlertCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                     <p className="text-xs text-emerald-800 leading-relaxed">
                       By signing up, you agree to a <b>2% commission per successful sale</b> through our platform. No monthly fees. Performance-driven earnings.
                     </p>
                  </div>
                </div>
             </div>

             <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-emerald-200 text-lg">
               Become an Agent
             </button>

             <p className="text-center text-sm text-gray-400">
               Already have an account? <span className="text-emerald-600 font-bold cursor-pointer hover:underline">Log in here</span>
             </p>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Portal Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-6 flex flex-col gap-8 md:sticky md:top-24 md:h-[calc(100vh-6rem)]">
         <div className="flex flex-col gap-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'listings', label: 'My Listings', icon: PlusCircle },
              { id: 'leads', label: 'Leads & CRM', icon: MessageSquare },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === item.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
         </div>

         <div className="mt-auto space-y-2 border-t pt-8">
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 w-full">
              <Settings className="w-5 h-5" /> Settings
            </button>
            <button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-rose-500 hover:bg-rose-50 w-full transition-colors">
              <LogOut className="w-5 h-5" /> Logout
            </button>
         </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-12">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-black text-gray-900 mb-2">Welcome Back, Haris!</h2>
                  <p className="text-gray-500 font-medium">Your portfolio in DHA Phase 6 is performing 20% better than last month.</p>
                </div>
                <div className="flex gap-4">
                   <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                      <div className="bg-emerald-50 p-2 rounded-xl"><Wallet className="text-emerald-600 w-6 h-6" /></div>
                      <div>
                        <div className="text-xs font-bold text-gray-400 uppercase">Total Earned</div>
                        <div className="text-xl font-black">PKR 1.2M</div>
                      </div>
                   </div>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                   { label: 'Active Listings', val: '12', icon: <PlusCircle className="text-blue-600" />, trend: '+2' },
                   { label: 'Pending Deals', val: '3', icon: <Clock className="text-amber-600" />, trend: '0' },
                   { label: 'New Leads', val: '48', icon: <MessageSquare className="text-emerald-600" />, trend: '+12' },
                   { label: 'Success Rate', val: '94%', icon: <CheckCircle2 className="text-indigo-600" />, trend: '+4%' },
                 ].map((stat, i) => (
                   <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-4">
                         <div className="p-3 bg-gray-50 rounded-2xl">{stat.icon}</div>
                         <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{stat.trend}</span>
                      </div>
                      <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
                      <div className="text-3xl font-black">{stat.val}</div>
                   </div>
                 ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Performance Chart Placeholder */}
                <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 min-h-[400px] flex flex-col">
                   <h3 className="text-xl font-bold mb-8 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-600" /> Revenue Growth</h3>
                   <div className="flex-grow bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100 flex items-center justify-center p-8">
                       <div className="text-center">
                          <BarChart3 className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                          <p className="text-gray-400 font-medium">Interactive Chart will appear here when more sales data is captured.</p>
                       </div>
                   </div>
                </div>

                {/* Performance Feed */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                   <h3 className="text-xl font-bold mb-8">Recent Leads</h3>
                   <div className="space-y-6">
                      {[
                        { name: 'Ahmed Raza', time: '12 mins ago', property: '10 Marla House', status: 'New' },
                        { name: 'Sarah Malik', time: '2 hours ago', property: 'DHA Apartment', status: 'Contacted' },
                        { name: 'Zeeshan Ali', time: '1 day ago', property: 'Bahria Plot', status: 'Meeting' },
                      ].map((lead, i) => (
                         <div key={i} className="flex items-center gap-4 border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">{lead.name[0]}</div>
                            <div className="flex-grow">
                               <div className="font-bold flex items-center justify-between">
                                  <span>{lead.name}</span>
                                  <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full uppercase">{lead.status}</span>
                               </div>
                               <div className="text-xs text-gray-400">{lead.property} • {lead.time}</div>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'listings' && (
             <motion.div 
               key="listings"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="space-y-8"
             >
                <div className="flex justify-between items-center">
                   <h2 className="text-3xl font-black text-gray-900">Manage Listings</h2>
                   <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition shadow-lg shadow-emerald-200">
                     <PlusCircle className="w-5 h-5" /> Add Property
                   </button>
                </div>
                <div className="bg-white p-12 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
                   <LayoutDashboard className="w-20 h-20 text-gray-100 mb-6" />
                   <h3 className="text-2xl font-bold mb-4">No Listings Found</h3>
                   <p className="text-gray-400 max-w-sm mb-8 font-medium">Start adding properties in DHA, Bahria Town, or Clifton to begin generating leads through Walexis Homes.</p>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AgentPortal;
