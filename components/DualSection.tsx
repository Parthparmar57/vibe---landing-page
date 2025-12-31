
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../contexts/AuthContext';

interface DualSectionProps {
  onOpenAuth: (mode: 'login' | 'signup', role: UserRole) => void;
}

const DualSection: React.FC<DualSectionProps> = ({ onOpenAuth }) => {
  return (
    <section id="dual" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* For Students */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2.5rem] shadow-xl border border-indigo-100 flex flex-col overflow-hidden group"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                alt="Students"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
              <div className="absolute bottom-4 left-8">
                <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap size={24} />
                </div>
              </div>
            </div>
            
            <div className="p-10 pt-4 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">For Students</h3>
                <p className="text-slate-600 mb-8">Bridge the gap between classroom theory and real-world execution. Land a role that matters.</p>
                
                <ul className="space-y-4 mb-10">
                  {['Direct access to startups', 'Personalized job alerts', 'Profile building tools', 'Interview prep help'].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700 space-x-3">
                      <div className="flex-shrink-0 w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="text-indigo-500 w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={() => onOpenAuth('signup', 'student')}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-100"
              >
                Join as Student
              </button>
            </div>
          </motion.div>

          {/* For Companies */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-[2.5rem] shadow-xl border border-slate-800 flex flex-col overflow-hidden text-white group"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                alt="Office Space"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
              <div className="absolute bottom-4 left-8">
                <div className="w-12 h-12 bg-white text-slate-900 rounded-xl flex items-center justify-center shadow-lg">
                  <Briefcase size={24} />
                </div>
              </div>
            </div>

            <div className="p-10 pt-4 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-4">For Companies</h3>
                <p className="text-slate-300 mb-8">Find the next generation of leaders. Save time and resources on hiring with our smart vetting system.</p>
                
                <ul className="space-y-4 mb-10">
                  {['Verified candidate pool', 'Automated screening', 'Brand promotion tools', 'Dedicated support'].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-300 space-x-3">
                      <div className="flex-shrink-0 w-5 h-5 bg-white/10 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="text-indigo-400 w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={() => onOpenAuth('signup', 'company')}
                className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-all active:scale-95 shadow-lg"
              >
                List Your Company
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DualSection;
