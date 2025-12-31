
import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Active Students', value: '50K+' },
  { label: 'Companies Onboarded', value: '2.5K+' },
  { label: 'Successful Placements', value: '15K+' },
  { label: 'Verified Openings', value: '800+' },
];

const Stats: React.FC = () => {
  return (
    <section className="relative py-20 bg-indigo-900 overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80" 
          alt="Modern office background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-indigo-900/80" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <h3 className="text-4xl lg:text-5xl font-black text-white mb-2 tracking-tight">{stat.value}</h3>
              <p className="text-indigo-200 font-semibold uppercase tracking-widest text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
