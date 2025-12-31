
import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, ShieldCheck, Zap, BrainCircuit, Target } from 'lucide-react';

const featureList = [
  {
    title: 'Easy Applications',
    desc: 'Apply to multiple top-tier internships with just a single profile setup.',
    icon: <MousePointer2 />,
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'Verified Companies',
    desc: 'Every company on VIBE goes through a strict verification process for safety.',
    icon: <ShieldCheck />,
    color: 'bg-emerald-50 text-emerald-600'
  },
  {
    title: 'Smart Shortlisting',
    desc: 'AI-driven system matches your skills with the perfect industry roles.',
    icon: <BrainCircuit />,
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: 'Skill-Based Roles',
    desc: 'Browse opportunities that specifically match your tech or creative stack.',
    icon: <Target />,
    color: 'bg-orange-50 text-orange-600'
  },
  {
    title: 'Fast Process',
    desc: 'Get feedback on your applications within 48-72 hours on average.',
    icon: <Zap />,
    color: 'bg-amber-50 text-amber-600'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Built for the Modern Workforce</h2>
          <p className="text-lg text-slate-600">Everything you need to land your first breakthrough role or find the best talent for your growing team.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}>
                {/* Fix: Explicitly cast feature.icon to React.ReactElement<any> to resolve TypeScript error when passing the 'size' prop to cloneElement */}
                {React.cloneElement(feature.icon as React.ReactElement<any>, { size: 28 })}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
