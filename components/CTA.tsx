
import React from 'react';
import { motion } from 'framer-motion';
import { UserRole } from '../contexts/AuthContext';

interface CTAProps {
  onOpenAuth: (mode: 'login' | 'signup', role: UserRole) => void;
}

const CTA: React.FC<CTAProps> = ({ onOpenAuth }) => {
  return (
    <section className="py-24 bg-white px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="container mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[3rem] py-20 px-8 text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-300"
      >
        {/* Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Your Career Journey Starts with VIBE</h2>
          <p className="text-xl text-indigo-100 mb-12">Join thousands of students and companies building the future together. Registration takes less than 2 minutes.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => onOpenAuth('signup', 'student')}
              className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl shadow-indigo-900/20 active:scale-95"
            >
              Join VIBE Today
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-white/30 text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all">
              View All Openings
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
