/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, Search, Users, BookOpen, UserPlus, Heart, User, TrendingUp, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';
  const showBackground = scrolled || !isHome;

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home className="w-4 h-4" /> },
    { name: 'Properties', path: '/listings', icon: <Search className="w-4 h-4" /> },
    { name: 'Agents', path: '/agents', icon: <Users className="w-4 h-4" /> },
    { name: 'Installments', path: '/installments', icon: <TrendingUp className="w-4 h-4" /> },
    { name: 'About', path: '/about', icon: <BookOpen className="w-4 h-4" /> },
    { name: 'Contact', path: '/contact', icon: <Mail className="w-4 h-4" /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showBackground ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="bg-emerald-600 p-1.5 rounded-lg"
            >
              <Home className="w-6 h-6 text-white" />
            </motion.div>
            <span className={`text-xl font-bold tracking-tight ${showBackground ? 'text-gray-900' : 'text-white'}`}>
              WALEXIS <span className="text-emerald-500">HOMES</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-emerald-500 flex items-center gap-1.5 ${
                  showBackground 
                    ? (isActive(link.path) ? 'text-emerald-600' : 'text-gray-600')
                    : (isActive(link.path) ? 'text-emerald-400' : 'text-gray-100')
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/user-portal"
              className={`p-2 rounded-full transition-colors flex items-center gap-2 ${
                showBackground ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-xs font-bold md:hidden">My Portal</span>
            </Link>
            <Link
              to="/agent-portal"
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              Agent Portal
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
             <Link
              to="/user-portal"
              className={`p-2 rounded-full ${showBackground ? 'text-gray-600' : 'text-white'}`}
            >
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${showBackground ? 'text-gray-600' : 'text-white'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-xl transition-colors ${
                    isActive(link.path) ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {link.icon}
                  <span className="font-medium">{link.name}</span>
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <Link
                  to="/agent-portal"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center space-x-2 w-full bg-emerald-600 text-white px-4 py-3 rounded-xl font-semibold"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Agent Portal</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
