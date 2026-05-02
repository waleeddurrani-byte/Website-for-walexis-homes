/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Mail, Phone, MapPin, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                WALEXIS <span className="text-emerald-500">HOMES</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Pakistan's premium real estate platform. We connect buyers, sellers, and investors with handpicked listings and trusted local experts.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-emerald-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><MessageCircle className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/listings" className="hover:text-emerald-500 transition-colors">Search Properties</Link></li>
              <li><Link to="/agents" className="hover:text-emerald-500 transition-colors">Meet Our Agents</Link></li>
              <li><Link to="/blog" className="hover:text-emerald-500 transition-colors">Market Trends</Link></li>
              <li><Link to="/agent-portal" className="hover:text-emerald-500 transition-colors">List Your Property</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-white font-semibold mb-6">Major Cities</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/listings?city=Lahore" className="hover:text-emerald-500 transition-colors">Properties in Lahore</Link></li>
              <li><Link to="/listings?city=Karachi" className="hover:text-emerald-500 transition-colors">Properties in Karachi</Link></li>
              <li><Link to="/listings?city=Islamabad" className="hover:text-emerald-500 transition-colors">Properties in Islamabad</Link></li>
              <li><Link to="/listings?city=Rawalpindi" className="hover:text-emerald-500 transition-colors">Properties in Rawalpindi</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold mb-6">Contact Us</h3>
            <div className="flex items-start space-x-3 text-sm">
              <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>Main Boulevard, DHA Phase 6, Lahore, Pakistan</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>+92 42 111 222 333</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>info@walexishomes.pk</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© 2024 Walexis Homes. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
