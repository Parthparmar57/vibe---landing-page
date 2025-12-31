
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Create Your Profile',
    desc: 'Upload your resume and showcase your skills, projects, and goals.',
    color: 'border-indigo-200'
  },
  {
    num: '02',
    title: 'Explore & Apply',
    desc: 'One-click application to hundreds of curated internship openings.',
    color: 'border-purple-200'
  },
  {
    num: '03',
    title: 'Get Shortlisted',
    desc: 'Direct communication with hiring managers and start your journey.',
    color: 'border-emerald-200'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80" 
                alt="Student working on laptop" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-indigo-600/10 mix-blend-multiply" />
              
              {/* Floating Badge */}
              <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center space-x-3 border border-white">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle2 className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</p>
                  <p className="text-slate-800 font-bold">Interview Scheduled</p>
                </div>
              </div>
            </div>
            
            {/* Background Shape */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-full h-full bg-indigo-50 rounded-[3rem]" />
          </motion.div>

          <div className="lg:w-1/2">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">How VIBE Works</h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
              We've simplified the journey from student to professional. No more long forms, just results and real connections.
            </p>
            
            <div className="space-y-6">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start space-x-6 p-6 rounded-2xl hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                    {step.num}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
