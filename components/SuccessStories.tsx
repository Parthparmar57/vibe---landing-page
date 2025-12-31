
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const stories = [
  {
    name: "Marcus Chen",
    role: "UX Design Intern",
    company: "Spotify",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80",
    quote: "VIBE matched me with Spotify based on my portfolio projects. Three weeks later, I was starting my dream internship."
  },
  {
    name: "Elena Rodriguez",
    role: "Frontend Engineer",
    company: "Stripe",
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&q=80",
    quote: "The direct application process is a game changer. No black holes, just direct contact with hiring managers."
  },
  {
    name: "David Kim",
    role: "Data Analyst",
    company: "Tesla",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
    quote: "I found a remote internship that perfectly fits my university schedule. VIBE makes the search so much easier."
  }
];

const SuccessStories: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Real Students, Real Impact</h2>
          <p className="text-lg text-slate-600">Join thousands of students who have launched their careers through our platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 bg-slate-50 rounded-[2.5rem] text-left relative group border border-slate-100 hover:bg-indigo-50/50 transition-all"
            >
              <div className="absolute top-6 right-8 text-indigo-100 group-hover:text-indigo-200 transition-colors">
                <Quote size={48} />
              </div>
              
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md">
                  <img src={story.img} className="w-full h-full object-cover" alt={story.name} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{story.name}</h4>
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{story.company}</p>
                </div>
              </div>

              <p className="text-slate-600 italic leading-relaxed relative z-10">
                "{story.quote}"
              </p>
              
              <div className="mt-6 pt-6 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">{story.role}</span>
                <span className="text-[10px] px-2 py-1 bg-white border border-slate-100 rounded text-slate-500 uppercase font-bold tracking-tighter">Verified Story</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
