
import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star, Users, Zap } from 'lucide-react';
import { UserRole } from '../contexts/AuthContext.tsx';

interface HeroProps {
  onOpenAuth: (mode: 'login' | 'signup', role: UserRole) => void;
}

export default function Hero({ onOpenAuth }: HeroProps) {
  const phrases = useMemo(() => ["Career Vibe", "Future Goals", "Dream Role", "Tech Journey"], []);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = phrases[phraseIndex];
    
    // If finished typing, pause then start deleting
    if (!isDeleting && displayText === currentFullText) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    // If finished deleting, switch to next phrase
    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    // Typing/Deleting timer
    const timer = setTimeout(() => {
      setDisplayText(prev => 
        isDeleting 
          ? currentFullText.substring(0, prev.length - 1)
          : currentFullText.substring(0, prev.length + 1)
      );
    }, isDeleting ? 40 : 80);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex, phrases]);

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Image with Improved Transparency Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80" 
          alt="Students collaborating" 
          className="w-full h-full object-cover opacity-40"
        />
        {/* Low opacity white/indigo gradient to keep text readable while showing background */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-indigo-100/30 backdrop-blur-[2px]" />
      </div>

      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-200/20 rounded-full blur-3xl -mr-96 -mt-96 pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-200/20 rounded-full blur-3xl -ml-64 -mb-64 pointer-events-none z-0" />
      
      {/* Floating Animated Orbs */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-4 h-4 bg-indigo-400 rounded-full blur-sm hidden lg:block z-0"
      />
      <motion.div 
        animate={{ 
          y: [0, 30, 0],
          opacity: [0.2, 0.5, 0.2] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/3 right-1/4 w-6 h-6 bg-purple-400 rounded-full blur-sm hidden lg:block z-0"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-3/5 text-left space-y-10">
            <div className="relative">
              {/* Trust Badge */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 py-2 px-5 rounded-full bg-slate-900 text-white mb-8 shadow-2xl shadow-slate-200"
              >
                <Star size={16} fill="#FACC15" className="text-yellow-400" />
                <span className="text-xs font-black tracking-widest uppercase">The #1 Internship Platform for Gen-Z</span>
              </motion.div>

              <div className="min-h-[12rem] lg:min-h-[16rem] flex flex-col justify-end">
                <h1 className="text-6xl lg:text-[5.5rem] font-[900] text-slate-900 leading-[0.95] tracking-tight">
                  <span className="block mb-2 opacity-100">Kickstart Your</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 relative">
                    {displayText}
                    {/* Subtle Typing Cursor */}
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ 
                        duration: 0.8, 
                        repeat: Infinity, 
                        ease: "linear",
                      }}
                      className="inline-block w-1.5 h-12 lg:h-20 bg-indigo-600 ml-2 align-middle"
                    />
                  </span>
                </h1>
              </div>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-8 text-xl text-slate-900 max-w-xl leading-relaxed font-bold drop-shadow-sm"
              >
                VIBE bridges the gap between top-tier Gen-Z talent and global companies. Discover internships that actually fit your skills and goals.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <button 
                onClick={() => onOpenAuth('signup', 'student')}
                className="group w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-lg flex items-center justify-center space-x-3 hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-indigo-200"
              >
                <span>Find Your Role</span>
                <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => onOpenAuth('signup', 'company')}
                className="w-full sm:w-auto px-10 py-5 bg-white border-2 border-slate-200 text-slate-800 rounded-[2rem] font-bold text-lg flex items-center justify-center space-x-3 hover:border-indigo-100 hover:bg-slate-50 active:scale-95 transition-all shadow-sm"
              >
                <Zap size={20} className="text-indigo-600" />
                <span>Post Openings</span>
              </button>
            </motion.div>

            {/* Social Proof Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="pt-8 border-t border-slate-300 flex flex-col md:flex-row md:items-center gap-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80',
                  ].map((url, i) => (
                    <img 
                      key={i}
                      src={url}
                      className="w-12 h-12 rounded-full border-4 border-white shadow-xl object-cover"
                      alt="User profile"
                    />
                  ))}
                  <div className="w-12 h-12 rounded-full bg-indigo-50 border-4 border-white flex items-center justify-center text-indigo-600 font-bold text-xs shadow-xl">
                    +15k
                  </div>
                </div>
                <div>
                  <div className="flex items-center text-yellow-500 mb-0.5">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-sm font-bold text-slate-900">Trusted by Gen-Z Talent</p>
                </div>
              </div>
              
              <div className="h-10 w-px bg-slate-300 hidden md:block" />
              
              <div className="flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all cursor-default">
                <Users size={20} className="text-slate-900" />
                <span className="font-black text-slate-900 italic">verified startups</span>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="w-full lg:w-2/5 relative"
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(79,70,229,0.3)] border-[12px] border-white aspect-[5/6] group bg-white">
              <img 
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80" 
                alt="Gen-Z professionals collaborating"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 via-transparent to-transparent opacity-60" />
            </div>
            
            {/* Success Notification Floating Card */}
            <motion.div 
              className="absolute -bottom-10 -left-16 bg-white p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20 hidden md:block border border-slate-100"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-4 border-green-50 shadow-inner">
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&q=80" className="w-full h-full object-cover" alt="Student success" />
                </div>
                <div>
                  <div className="flex items-center space-x-1 mb-0.5">
                    <span className="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-50 px-2 py-0.5 rounded-full">New Placement</span>
                  </div>
                  <p className="text-slate-900 font-black leading-tight">Emma hired at Figma</p>
                  <p className="text-[11px] text-slate-400 font-medium">Design Systems Intern • 2m ago</p>
                </div>
              </div>
            </motion.div>

            {/* Achievement Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: 12 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -top-10 -right-10 z-20 bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6 rounded-[2rem] shadow-2xl flex flex-col items-center justify-center w-32 h-32 border-4 border-white"
            >
              <span className="text-[10px] font-black uppercase tracking-widest leading-none mb-1 text-indigo-100">Top Rated</span>
              <span className="text-3xl font-black leading-none italic">#1</span>
              <span className="text-[10px] font-bold text-center leading-tight mt-1 opacity-90">Career Tool for Gen-Z</span>
            </motion.div>

            {/* Aesthetic Glow Shape */}
            <div className="absolute -z-10 -bottom-12 -right-12 w-full h-full bg-indigo-600/10 rounded-[3rem] rotate-6 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
