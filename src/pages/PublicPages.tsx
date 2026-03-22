import React, { useState, useRef } from 'react';
import { 
  CheckCircle2, MapPin, Phone, Mail, Clock, Send, Upload, 
  Filter, ExternalLink, ChevronRight, HardHat, Zap, Settings, 
  PencilRuler, Calendar, Briefcase, Users, Target, Award,
  Search, FileText, Check, ArrowRight, Star
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { cn } from '../utils';
import { Page, Service, Project } from '../types';
import { SERVICES, PROJECTS, TEAM, JOBS } from '../constants';

// Mock icon for ShieldCheck
export const ShieldCheck = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

export const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden" aria-labelledby="hero-heading">
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
            alt="Construction site with heavy machinery and engineers working on infrastructure" 
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/70 to-transparent"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.span 
              variants={itemVariants}
              className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
            >
              Integrated Engineering Solutions
            </motion.span>
            <motion.h1 
              id="hero-heading"
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6"
            >
              Delivering <span className="text-orange-500">Excellence</span> through Engineering
            </motion.h1>
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed"
            >
              Badmus Construction Company provides world-class technical solutions across civil, electrical, and mechanical sectors. We turn complex challenges into sustainable infrastructure.
            </motion.p>
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => setPage('quote')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center group"
              >
                Request a Quote <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setPage('projects')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg font-bold text-lg transition-all"
              >
                View Our Projects
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-0 right-0 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 bg-white/10 backdrop-blur-xl border border-white/20 p-6 lg:p-8 rounded-2xl">
              {[
                { label: 'Projects Completed', value: '250+' },
                { label: 'Expert Engineers', value: '45+' },
                { label: 'Years Experience', value: '15+' },
                { label: 'Client Satisfaction', value: '99%' },
              ].map((stat, i) => (
                <div key={i} className="text-center md:border-r last:border-0 border-white/10">
                  <div className="text-2xl lg:text-3xl font-bold text-orange-500 mb-1">{stat.value}</div>
                  <div className="text-[10px] lg:text-sm text-blue-100 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white" aria-labelledby="about-intro-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                  alt="Badmus engineers collaborating on a technical project in a modern office" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-orange-100 rounded-2xl -z-0 hidden md:block"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-blue-100 rounded-full -z-0 hidden md:block"></div>
              
              <div className="absolute bottom-8 left-8 bg-blue-900 text-white p-6 rounded-xl shadow-xl hidden md:block max-w-[200px]">
                <Award className="w-10 h-10 text-orange-500 mb-4" />
                <p className="font-bold text-lg">ISO 9001:2015 Certified Company</p>
              </div>
            </div>

            <div>
              <h2 id="about-intro-heading" className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-4 flex items-center">
                <span className="w-8 h-[2px] bg-orange-500 mr-3"></span> Who We Are
              </h2>
              <h3 className="text-4xl font-bold text-blue-950 mb-6 leading-tight">
                Your Trusted Partner in <span className="text-orange-500">Engineering Innovation</span>
              </h3>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Badmus Construction Company is a multi-disciplinary engineering firm dedicated to providing high-quality technical services. We combine years of expertise with modern technology to deliver solutions that are efficient, cost-effective, and sustainable.
              </p>
              <div className="space-y-4 mb-10">
                {[
                  'Expertise across Civil, Electrical, and Mechanical domains',
                  'Commitment to safety and environmental standards',
                  'Innovative designs using state-of-the-art software',
                  'Timely project delivery and rigorous quality control'
                ].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setPage('about')}
                className="text-blue-900 font-bold flex items-center group"
              >
                Learn More About Us <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-blue-50" aria-labelledby="services-highlight-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-4">Our Core Services</h2>
            <h3 id="services-highlight-heading" className="text-4xl font-bold text-blue-950 mb-6">Comprehensive Engineering Solutions</h3>
            <p className="text-gray-600">We offer a wide range of specialized services tailored to meet the unique needs of our clients in various industries.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => {
              const Icon = { HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase }[service.icon] || Settings;
              return (
                <motion.div 
                  key={service.id}
                  whileHover={{ 
                    y: -10,
                    scale: 1.02,
                    boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-blue-100 group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                    <Icon className="w-8 h-8 text-blue-900 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold text-blue-950 mb-4">{service.title}</h4>
                  <p className="text-gray-600 mb-6 line-clamp-3">{service.description}</p>
                  <button 
                    onClick={() => setPage('services')}
                    className="text-orange-600 font-bold flex items-center text-sm group-hover:text-orange-700"
                  >
                    Read More <ChevronRight className="ml-1 w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-blue-950 text-white overflow-hidden relative" aria-labelledby="why-choose-us-heading">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-500/10 skew-x-12 translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-4">Why Choose Badmus</h2>
              <h3 id="why-choose-us-heading" className="text-4xl font-bold mb-8">Excellence is Not an Act, But a Habit</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Target, title: 'Precision', desc: 'Meticulous attention to detail in every calculation and design.' },
                  { icon: Users, title: 'Expert Team', desc: 'Highly qualified engineers with decades of combined experience.' },
                  { icon: Clock, title: 'Timely Delivery', desc: 'We value your time and adhere strictly to project timelines.' },
                  { icon: ShieldCheck, title: 'Safety First', desc: 'Uncompromising commitment to safety and quality standards.' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i}>
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-orange-500" />
                      </div>
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-blue-200 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border-8 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern architectural engineering project showcasing structural precision" 
                  className="w-full h-auto"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-orange-500 p-8 rounded-2xl shadow-2xl">
                <div className="text-4xl font-bold mb-1">15+</div>
                <div className="text-sm font-bold uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 bg-blue-50/50" aria-labelledby="featured-projects-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-orange-600 text-sm font-bold uppercase tracking-widest mb-4">Our Portfolio</h2>
              <h3 id="featured-projects-heading" className="text-4xl font-bold text-blue-950">Engineering Feats that Define Us</h3>
            </div>
            <button 
              onClick={() => setPage('projects')}
              aria-label="View all engineering projects"
              className="mt-8 md:mt-0 text-blue-900 font-bold flex items-center group"
            >
              View All Projects <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
                  <motion.img 
                    src={project.image} 
                    alt={`${project.title} - ${project.category} engineering project by Badmus`} 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <p className="text-white text-sm font-medium">{project.description}</p>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-blue-950 group-hover:text-orange-500 transition-colors">{project.title}</h4>
                <p className="text-orange-600 text-sm font-bold uppercase tracking-wider mt-2">{project.category} Engineering</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-4">Testimonials</h2>
            <h3 id="testimonials-heading" className="text-4xl font-bold text-blue-950">What Our Clients Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'John Doe', role: 'Project Manager, City Council', text: 'Badmus delivered our bridge project ahead of schedule and with exceptional quality. Their team is professional and highly skilled.' },
              { name: 'Sarah Smith', role: 'CEO, PowerGen Ltd', text: 'The electrical installations provided by Badmus were top-notch. Their attention to safety and efficiency is unmatched in the industry.' },
              { name: 'Michael Brown', role: 'Director, BuildRight Construction', text: 'We have partnered with Badmus on several projects. Their engineering designs are always innovative and practical.' },
            ].map((t, i) => (
              <div key={i} className="bg-blue-50 p-8 rounded-2xl relative">
                <div className="flex text-orange-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-700 italic mb-6">"{t.text}"</p>
                <div>
                  <div className="font-bold text-blue-950">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-4xl text-orange-200 font-serif">"</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500" aria-labelledby="cta-heading-home">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="cta-heading-home" className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to Start Your Next Engineering Project?</h2>
          <p className="text-white/90 text-xl mb-10 max-w-2xl mx-auto">Contact us today for a free consultation and let our experts help you bring your vision to life.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => setPage('quote')}
              aria-label="Request a quote for your engineering project"
              className="bg-blue-950 hover:bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Request a Quote
            </button>
            <button 
              onClick={() => setPage('contact')}
              aria-label="Contact Badmus Construction Company"
              className="bg-white hover:bg-gray-100 text-blue-950 px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
// --- Shared Components ---

const PageHeader = ({ title, subtitle, bgImage }: { title: string, subtitle?: string, bgImage: string }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative py-32 flex items-center overflow-hidden">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={bgImage} 
          alt={title} 
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-blue-950/80"></div>
      </motion.div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold mb-6"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

// --- Pages ---

export const AboutPage = () => (
  <div>
    <PageHeader 
      title="About Badmus" 
      subtitle="A legacy of engineering excellence and technical innovation."
      bgImage="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000"
    />
    
    <section className="py-24 bg-white" aria-labelledby="about-story-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-4">Our Story</h2>
            <h3 id="about-story-heading" className="text-4xl font-bold text-blue-950 mb-6">Building the Future Since 2011</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Badmus Construction Company was founded with a vision to bridge the gap in technical expertise within the Nigerian engineering sector. Over the past 15 years, we have grown from a small consultancy into a full-service engineering firm.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our journey is marked by a relentless pursuit of quality and a commitment to our core values. We believe that engineering is not just about structures and systems, but about improving lives and building sustainable communities.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <div className="text-3xl font-bold text-blue-900 mb-1">15+</div>
                <div className="text-sm text-gray-500 font-medium">Years in Industry</div>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <div className="text-3xl font-bold text-orange-600 mb-1">250+</div>
                <div className="text-sm text-gray-500 font-medium">Projects Delivered</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?auto=format&fit=crop&q=80&w=1000" 
              alt="Badmus corporate headquarters and engineering office" 
              className="rounded-2xl shadow-2xl"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          <div className="text-center p-8 bg-blue-50 rounded-2xl">
            <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-blue-950 mb-4">Our Mission</h4>
            <p className="text-gray-600">To provide innovative, reliable, and cost-effective engineering solutions that exceed client expectations while maintaining the highest standards of safety and integrity.</p>
          </div>
          <div className="text-center p-8 bg-orange-50 rounded-2xl">
            <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-blue-950 mb-4">Our Vision</h4>
            <p className="text-gray-600">To be the leading engineering firm in Africa, recognized for our technical excellence, sustainable practices, and contribution to infrastructure development.</p>
          </div>
          <div className="text-center p-8 bg-blue-50 rounded-2xl">
            <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-blue-950 mb-4">Core Values</h4>
            <p className="text-gray-600">Integrity, Innovation, Excellence, Safety, and Collaboration are the pillars that guide every decision we make and every project we undertake.</p>
          </div>
        </div>

        <div aria-labelledby="leadership-heading">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-4">Our Leadership</h2>
            <h3 id="leadership-heading" className="text-4xl font-bold text-blue-950">The Minds Behind Badmus</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.filter(m => m.isLeadership).map((member) => (
              <motion.div 
                key={member.id} 
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <div className="flex space-x-4">
                      <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-colors cursor-pointer">
                        <Mail className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-blue-950 mb-1">{member.name}</h4>
                <p className="text-orange-600 font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const ServicesPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div>
    <PageHeader 
      title="Our Services" 
      subtitle="Specialized engineering solutions across multiple disciplines."
      bgImage="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=2000"
    />
    
    <section className="py-24 bg-white" aria-labelledby="services-list-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services-list-heading" className="sr-only">Our Specialized Engineering Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {SERVICES.map((service) => {
            const Icon = { HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase }[service.icon] || Settings;
            return (
              <motion.div 
                key={service.id} 
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group cursor-pointer"
              >
                <div className="h-48 sm:h-64 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={`${service.title} - Professional engineering service by Badmus`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-orange-500 text-white p-3 rounded-xl shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex-grow flex flex-col">
                  <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-8 flex-grow text-sm sm:text-base">{service.description}</p>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setPage('quote'); }}
                    className="w-full bg-blue-950 hover:bg-orange-500 text-white py-3 rounded-lg font-bold transition-colors flex items-center justify-center text-sm sm:text-base"
                  >
                    Inquire About Service <ChevronRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export const ProjectsPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Civil', 'Electrical', 'Mechanical', 'Design'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div>
      <PageHeader 
        title="Project Portfolio" 
        subtitle="Showcasing our track record of successful engineering feats."
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 bg-white" aria-labelledby="projects-portfolio-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="projects-portfolio-heading" className="sr-only">Our Engineering Project Portfolio</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={cn(
                  "px-6 py-2 rounded-full font-bold transition-all",
                  filter === cat 
                    ? "bg-orange-500 text-white shadow-lg" 
                    : "bg-blue-50 text-blue-900 hover:bg-blue-100"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {filteredProjects.map((project, idx) => (
              <motion.div 
                key={project.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                  <motion.img 
                    src={project.image} 
                    alt={`${project.title} - ${project.category} engineering project`} 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={cn(
                      "px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg",
                      project.status === 'Completed' ? "bg-green-500 text-white" : "bg-orange-500 text-white"
                    )}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-orange-600 font-bold text-sm uppercase tracking-widest mb-2 block">{project.category} Engineering</span>
                    <h3 className="text-2xl font-bold text-blue-950 group-hover:text-orange-600 transition-colors">{project.title}</h3>
                    <p className="text-gray-600 mt-2">{project.description}</p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-full text-blue-900 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const QuotePage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader 
        title="Request a Quote" 
        subtitle="Tell us about your project and get a detailed technical proposal."
        bgImage="https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {submitted ? (
              <div className="p-16 text-center">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold text-blue-950 mb-4">Request Submitted Successfully!</h2>
                <p className="text-gray-600 mb-8">Thank you for reaching out to Badmus. Our engineering team will review your requirements and get back to you within 48 hours with a preliminary proposal.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <div className="p-8 md:p-12">
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Full Name</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Company Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="Acme Corp" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Email Address</label>
                    <input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Phone Number</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="+234 ..." />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Service Type</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all">
                      {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Project Description</label>
                    <textarea required rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" placeholder="Tell us about your project requirements..."></textarea>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Estimated Budget Range</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all">
                      <option>Below ₦1M</option>
                      <option>₦1M - ₦5M</option>
                      <option>₦5M - ₦20M</option>
                      <option>Above ₦20M</option>
                    </select>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-sm font-bold text-blue-950 mb-2">Project Documents (Optional)</label>
                    <div className="relative">
                      <input type="file" className="hidden" id="file-upload" />
                      <label htmlFor="file-upload" className="w-full px-4 py-3 rounded-lg border border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                        <Upload className="w-5 h-5 mr-2 text-gray-400" />
                        <span className="text-sm text-gray-500">Upload PDF/DOCX</span>
                      </label>
                    </div>
                  </div>
                  <div className="col-span-2 pt-4">
                    <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all transform hover:scale-[1.02]">
                      Submit Quote Request
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export const CareersPage = () => {
  const [applied, setApplied] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Careers at Badmus" 
        subtitle="Join a team of passionate engineers building the future."
        bgImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 bg-white" aria-labelledby="careers-intro-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-orange-500 font-bold uppercase tracking-widest mb-4">Open Positions</h2>
            <h3 id="careers-intro-heading" className="text-4xl font-bold text-blue-950">Current Opportunities</h3>
          </div>

          <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
            {JOBS.map((job) => (
              <div key={job.id} className="bg-blue-50 p-8 rounded-2xl border border-blue-100 flex flex-col md:flex-row md:items-center justify-between hover:shadow-lg transition-all">
                <div>
                  <h4 className="text-xl font-bold text-blue-950 mb-2">{job.title}</h4>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location}</span>
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {job.type}</span>
                  </div>
                </div>
                <button 
                  onClick={() => window.scrollTo({ top: document.getElementById('apply-form')?.offsetTop! - 100, behavior: 'smooth' })}
                  className="mt-6 md:mt-0 bg-white text-blue-900 border border-blue-200 px-8 py-3 rounded-lg font-bold hover:bg-blue-900 hover:text-white transition-all"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          <div id="apply-form" className="mt-24 max-w-3xl mx-auto">
            <div className="bg-blue-950 text-white p-12 rounded-3xl shadow-2xl">
              {applied ? (
                <div className="text-center">
                  <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Application Received!</h3>
                  <p className="text-blue-200 mb-8">Thank you for your interest in SolaceGrid. Our HR team will review your application and contact you if your profile matches our requirements.</p>
                  <button onClick={() => setApplied(false)} className="text-orange-400 font-bold border-b border-orange-400">Back to jobs</button>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-bold mb-8 text-center">General Application</h3>
                  <form onSubmit={(e) => { e.preventDefault(); setApplied(true); }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-blue-200 mb-2">Full Name</label>
                        <input type="text" required className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-blue-200 mb-2">Email Address</label>
                        <input type="email" required className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-blue-200 mb-2">Position of Interest</label>
                      <select className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-orange-500 transition-all">
                        {JOBS.map(j => <option key={j.id} value={j.id} className="text-black">{j.title}</option>)}
                        <option value="other" className="text-black">Other / General</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-blue-200 mb-2">Upload CV / Resume</label>
                      <div className="relative">
                        <input type="file" className="hidden" id="cv-upload" />
                        <label htmlFor="cv-upload" className="w-full bg-white/5 border border-dashed border-white/30 rounded-lg px-4 py-8 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-all">
                          <Upload className="w-8 h-8 mb-2 text-blue-300" />
                          <span className="text-sm text-blue-300">Click to upload (PDF only)</span>
                        </label>
                      </div>
                    </div>
                    <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-xl">
                      Submit Application
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ContactPage = () => {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Contact Us" 
        subtitle="We're here to answer your questions and discuss your projects."
        bgImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 bg-white" aria-labelledby="contact-info-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="contact-info-heading" className="sr-only">Contact Information and Office Locations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <h3 className="text-3xl font-bold text-blue-950 mb-8">Get in Touch</h3>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <MapPin className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">Head Office</h4>
                    <p className="text-gray-600">45 Adebayo St, Ado-Ekiti, Ekiti State, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <MapPin className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">Branch Office</h4>
                    <p className="text-gray-600">Sango Area, Ibadan, Oyo State, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <Phone className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">Phone Numbers</h4>
                    <p className="text-gray-600">+234 800 123 4567</p>
                    <p className="text-gray-600">+234 701 987 6543</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mr-4 shrink-0">
                    <Mail className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-950 mb-1">Email Address</h4>
                    <p className="text-gray-600">info@solacegrid.com</p>
                    <p className="text-gray-600">support@solacegrid.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-blue-50 p-8 md:p-12 rounded-3xl border border-blue-100">
                {sent ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-blue-950 mb-4">Message Sent!</h3>
                    <p className="text-gray-600 mb-8">Thank you for contacting us. We will get back to you as soon as possible.</p>
                    <button onClick={() => setSent(false)} className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold">Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-blue-950 mb-2">Your Name</label>
                        <input type="text" required className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-blue-950 mb-2">Email Address</label>
                        <input type="email" required className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-blue-950 mb-2">Subject</label>
                      <input type="text" required className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-blue-950 mb-2">Message</label>
                      <textarea required rows={6} className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500 transition-all"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-blue-950 hover:bg-orange-500 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg flex items-center justify-center">
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center text-gray-500 bg-blue-50">
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-orange-500" />
            <p className="font-bold text-xl">Interactive Google Map Integration</p>
            <p className="text-sm">45 Adebayo St, Ado-Ekiti</p>
          </div>
        </div>
        {/* In a real app, you'd embed an iframe here */}
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.123456789!2d5.2123456789!3d7.6123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzYnNDQuNCJOIDXCsDEyJzQ0LjQiRQ!5e0!3m2!1sen!2sng!4v1234567890" 
          className="w-full h-full border-0 grayscale opacity-70"
          allowFullScreen 
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};
