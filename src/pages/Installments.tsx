/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Wallet, Calendar, ShieldCheck, ArrowRight, Download, Calculator, TrendingUp } from 'lucide-react';

const Installments = () => {
  const paymentPlans = [
    { title: 'Standard Plan', period: '3 Years', downPayment: '15%', features: ['Monthly Payouts', 'No Hidden Fees'], color: 'bg-emerald-600' },
    { title: 'Executive Plan', period: '5 Years', downPayment: '10%', features: ['Quarterly Payouts', 'Early Possession'], color: 'bg-indigo-600' },
    { title: 'Bullet Plan', period: '2 Years', downPayment: '25%', features: ['Lump Sum Savings', 'Instant File Transfer'], color: 'bg-amber-600' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gray-900 py-32 px-4 text-center text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1590066822830-681b4766b3f4?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed"></div>
         </div>
         <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
            >
               <h1 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">
                  Invest Smart with <br /><span className="text-emerald-500">Easy Installments</span>
               </h1>
               <p className="text-emerald-100 text-lg md:text-xl font-medium mb-12 opacity-80 italic">
                  "Start your home-owning journey today with as little as 10% down payment. Flexible plans for DHA, Bahria Town, and Gulberg."
               </p>
               <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-emerald-500 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-emerald-900">
                     <Calculator className="w-6 h-6" /> Calculate EMI
                  </button>
                  <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-3">
                     <Download className="w-6 h-6" /> Download PDF Guide
                  </button>
               </div>
            </motion.div>
         </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-24">
         {/* Plan Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {paymentPlans.map((plan, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100 group hover:shadow-2xl transition-all"
               >
                  <div className={`w-14 h-14 ${plan.color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                     <Wallet className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-black mb-1">{plan.title}</h3>
                  <div className="text-emerald-600 font-bold text-xs uppercase tracking-widest mb-6">Duration: {plan.period}</div>
                  
                  <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                     <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Down Payment</div>
                     <div className="text-4xl font-black text-gray-900">{plan.downPayment}</div>
                  </div>

                  <ul className="space-y-4 mb-10">
                     {plan.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-3 text-gray-500 font-medium">
                           <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                           {f}
                        </li>
                     ))}
                  </ul>

                  <button className={`w-full py-4 rounded-xl font-black text-sm text-white transition-all active:scale-95 ${plan.color}`}>
                     Choose Plan
                  </button>
               </motion.div>
            ))}
         </div>

         {/* Steps to Invest */}
         <section className="bg-white p-12 md:p-20 rounded-[3.5rem] shadow-sm border border-gray-100 border-dashed border-2">
            <h2 className="text-4xl font-black text-gray-900 mb-16 text-center tracking-tighter">Your Path to <span className="text-emerald-600">Possession</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
               {[
                 { title: 'Select Project', desc: 'Pick from our verified off-plan listings.', icon: <TrendingUp /> },
                 { title: 'Down Payment', desc: 'Secure your plot with a small upfront cost.', icon: <Wallet /> },
                 { title: 'EMI Schedule', desc: 'Automatic reminders for monthly payouts.', icon: <Calendar /> },
                 { title: 'Key Handover', desc: 'Collect your files and start construction!', icon: <ShieldCheck /> },
               ].map((step, i) => (
                 <div key={i} className="text-center relative">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 group hover:bg-emerald-600 hover:text-white transition-all cursor-pointer">
                       {React.isValidElement(step.icon) && React.cloneElement(step.icon as React.ReactElement<{ className?: string }>, { className: 'w-8 h-8' })}
                    </div>
                    <h4 className="font-black text-lg mb-2">{step.title}</h4>
                    <p className="text-xs text-gray-400 font-medium italic leading-relaxed">{step.desc}</p>
                 </div>
               ))}
            </div>
         </section>

         {/* Comparison Warning */}
         <div className="mt-24 bg-amber-50 border border-amber-100 p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center gap-8">
            <div className="bg-amber-100 p-6 rounded-3xl">
               <ShieldCheck className="w-12 h-12 text-amber-600" />
            </div>
            <div>
               <h4 className="text-2xl font-black text-amber-900 mb-2">Legal Verification Notice</h4>
               <p className="text-amber-800 font-medium italic max-w-2xl leading-relaxed">
                  "Always verify the development NOC from the CDA/LDA/KDA portal before committing to long-term installments. Our legal team can help you verify documents for free."
               </p>
            </div>
            <button className="bg-amber-600 text-white font-black px-8 py-4 rounded-xl shadow-lg shadow-amber-200 ml-auto whitespace-nowrap active:scale-95 transition-transform">
               Consult Legal Team
            </button>
         </div>
      </div>
    </div>
  );
};

export default Installments;
