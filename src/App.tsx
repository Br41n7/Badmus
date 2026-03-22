import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, 
  ChevronRight, HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase,
  Users, Target, Award, CheckCircle2, ArrowRight, Star, Filter, Plus,
  LayoutDashboard, FolderKanban, UserCircle, FileText, Bell, LogOut,
  TrendingUp, Clock, FileCheck, Download, Upload, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { cn } from './utils';
import { SERVICES, PROJECTS, TEAM, JOBS } from './constants';
import { Page, AdminPage, Service, Project } from './types';

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Projects', value: 'projects' },
    { label: 'Careers', value: 'careers' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <div className="bg-orange-500 p-2 rounded-lg mr-2">
              <HardHat className="text-white w-6 h-6" />
            </div>
            <div>
              <span className={cn("text-xl font-bold block leading-none", isScrolled ? "text-blue-900" : "text-white")}>Badmus</span>
              <span className={cn("text-[10px] uppercase tracking-widest font-semibold", isScrolled ? "text-orange-600" : "text-orange-400")}>Construction Company</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => setPage(link.value)}
                aria-label={`Go to ${link.label} page`}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-orange-500",
                  currentPage === link.value 
                    ? "text-orange-500" 
                    : (isScrolled ? "text-blue-900" : "text-white")
                )}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => setPage('quote')}
              aria-label="Request a quote"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all transform hover:scale-105"
            >
              Request Quote
            </button>
            <button 
              onClick={() => setPage('admin')}
              className={cn(
                "p-2 rounded-full transition-colors",
                isScrolled ? "text-blue-900 hover:bg-blue-50" : "text-white hover:bg-white/10"
              )}
              aria-label="Admin Dashboard"
              title="Admin Dashboard"
            >
              <UserCircle className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setPage('admin')}
              aria-label="Admin Dashboard"
              className={cn(isScrolled ? "text-blue-900" : "text-white")}
            >
              <UserCircle className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className={cn(isScrolled ? "text-blue-900" : "text-white")}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="p-4 flex justify-between items-center border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-orange-500 p-2 rounded-lg mr-2">
                  <HardHat className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-bold text-blue-950">SolaceGrid</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-blue-950">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex-grow overflow-y-auto px-4 py-8 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => { setPage(link.value); setMobileMenuOpen(false); }}
                  className={cn(
                    "block w-full text-left px-4 py-4 text-xl font-bold rounded-xl transition-all",
                    currentPage === link.value ? "bg-blue-50 text-orange-500" : "text-blue-950 hover:bg-blue-50"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <button 
                onClick={() => { setPage('quote'); setMobileMenuOpen(false); }}
                className="w-full bg-orange-500 text-white py-4 rounded-xl text-center font-bold text-lg shadow-lg"
              >
                Request Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="bg-orange-500 p-2 rounded-lg mr-2">
                <HardHat className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold block leading-none">Badmus</span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-orange-400">Construction Company</span>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6">
              Delivering excellence through integrated construction and engineering solutions. We build the future with precision and integrity.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Instagram, label: 'Instagram' }
              ].map(({ Icon, label }, i) => (
                <a 
                  key={i} 
                  href="#" 
                  aria-label={`Follow us on ${label}`}
                  className="bg-blue-900/50 p-2 rounded-full hover:bg-orange-500 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-orange-500/30 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3 text-sm text-blue-200">
              {['Home', 'About', 'Services', 'Projects', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => setPage(item.toLowerCase() as Page)}
                    className="hover:text-orange-400 transition-colors flex items-center"
                  >
                    <ChevronRight className="w-3 h-3 mr-2 text-orange-500" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-orange-500/30 pb-2 inline-block">Our Services</h3>
            <ul className="space-y-3 text-sm text-blue-200">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button 
                    onClick={() => setPage('services')}
                    className="hover:text-orange-400 transition-colors flex items-center text-left"
                  >
                    <ChevronRight className="w-3 h-3 mr-2 text-orange-500" />
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b border-orange-500/30 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4 text-sm text-blue-200">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-orange-500 shrink-0" />
                <span>45 Adebayo St, Ado-Ekiti, Nigeria</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-orange-500 shrink-0" />
                <span>+234 800 BADMUS (223687)</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-orange-500 shrink-0" />
                <span>info@badmusconstruction.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-blue-400">
          <p>© 2026 Badmus Construction Company. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

import { 
  HomePage, AboutPage, ServicesPage, ProjectsPage, QuotePage, CareersPage, ContactPage 
} from './pages/PublicPages';
import { AdminDashboard } from './pages/AdminDashboard';

// --- Main App Component ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  if (page === 'admin') {
    return <AdminDashboard setMainPage={setPage} />;
  }

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage setPage={setPage} />;
      case 'projects': return <ProjectsPage />;
      case 'quote': return <QuotePage />;
      case 'careers': return <CareersPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] bg-orange-500 text-white px-4 py-2 rounded-lg font-bold"
      >
        Skip to main content
      </a>
      <Navbar currentPage={page} setPage={setPage} />
      <main className="flex-grow" id="main-content">
        {renderPage()}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
