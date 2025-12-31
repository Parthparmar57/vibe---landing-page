import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  {
    name: 'Technology',
    count: '1,240+ Roles',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    color: 'from-blue-600'
  },
  {
    name: 'Creative & Design',
    count: '850+ Roles',
    img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80',
    color: 'from-purple-600'
  },
  {
    name: 'Business & Finance',
    count: '620+ Roles',
    img: 'https://images.unsplash.com/photo-1591696208162-a977affd381e?auto=format&fit=crop&w=800&q=80',
    color: 'from-emerald-600'
  },
  {
    name: 'Marketing & Sales',
    count: '930+ Roles',
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80',
    color: 'from-orange-600'
  }
];

const IndustryCategories: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Browse by Category</h2>
            <p className="text-lg text-slate-600">Explore opportunities across diverse industries and find the perfect environment to grow your skills.</p>
          </div>
          <button className="mt-6 md:mt-0 px-6 py-3 text-indigo-600 font-bold hover:bg-indigo-50 rounded-xl transition-all flex items-center space-x-2">
            <span>View All Categories</span>
            <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                boxShadow: "0 25px 50px -12px rgba(79, 70, 229, 0.25)"
              }}
              className="relative h-80 rounded-[2rem] overflow-hidden group cursor-pointer shadow-lg bg-white"
            >
              <img 
                src={cat.img} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={cat.name} 
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} to-transparent opacity-60 group-hover:opacity-75 transition-opacity duration-500`} />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h4 className="text-2xl font-bold mb-1 transform transition-transform duration-300 group-hover:-translate-y-1">{cat.name}</h4>
                <p className="text-white/80 font-medium text-sm transform transition-transform duration-300 group-hover:-translate-y-1">{cat.count}</p>
                
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="mt-4 flex items-center space-x-2 text-sm font-bold opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <span>Explore Jobs</span>
                  <ArrowUpRight size={16} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryCategories;