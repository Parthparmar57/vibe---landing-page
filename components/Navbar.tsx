
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket, User, LogOut, Settings, ChevronDown, Sparkles } from 'lucide-react';
import { useAuth, UserRole } from '../contexts/AuthContext.tsx';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'signup', role: UserRole) => void;
  onOpenProfile: () => void;
}

const NavLink = ({ href, children, active }: { href: string; children: React.ReactNode; active?: boolean }) => {
  return (
    <a href={href} className="group relative py-2 text-slate-600 hover:text-indigo-600 font-semibold transition-colors duration-300">
      <span>{children}</span>
      <motion.span 
        className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 origin-left"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
      {active && (
        <motion.span 
          layoutId="activeNav"
          className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"
          initial={false}
        />
      )}
    </a>
  );
};

const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onOpenProfile }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl border-b border-slate-100 py-3 shadow-lg shadow-slate-900/5' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3 group cursor-pointer"
        >
          <div className="relative">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-2.5 rounded-2xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
              <Rocket className="text-white w-6 h-6" />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0, 0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-indigo-400 blur-xl rounded-full -z-10"
            />
          </div>
          <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-indigo-600 to-slate-900 bg-[length:200%_auto] animate-gradient-x">
            VIBE
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          <div className="flex items-center space-x-8">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#how-it-works">How it Works</NavLink>
            <NavLink href="#dual">Partners</NavLink>
          </div>
          
          <div className="h-6 w-px bg-slate-200" />
          
          {!isAuthenticated ? (
            <div className="flex items-center space-x-6">
              <button 
                onClick={() => onOpenAuth('login', 'student')}
                className="text-slate-600 hover:text-indigo-600 font-bold transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={() => onOpenAuth('signup', 'student')}
                className="group relative px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100 hover:shadow-indigo-200 active:scale-95 transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Sparkles size={16} />
                  <span>Join Platform</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          ) : (
            <div className="relative">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-3 p-1.5 pl-4 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-white hover:shadow-md transition-all group"
              >
                <span className="font-bold text-slate-700">{user?.name}</span>
                <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-white shadow-sm">
                  <img src={user?.avatar} alt="User" className="w-full h-full object-cover" />
                </div>
                <ChevronDown className={`text-slate-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} size={16} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-xl rounded-[1.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-slate-100 py-3 z-20"
                    >
                      <div className="px-5 py-3 border-b border-slate-50 mb-2">
                        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Signed in as</p>
                        <p className="text-sm font-bold text-slate-900 truncate">{user?.email}</p>
                      </div>
                      <button 
                        onClick={() => { setIsDropdownOpen(false); onOpenProfile(); }}
                        className="w-full flex items-center space-x-3 px-5 py-3 hover:bg-indigo-50/50 text-slate-700 transition-colors"
                      >
                        <User size={18} className="text-slate-400" />
                        <span className="font-bold">Profile Settings</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 px-5 py-3 hover:bg-indigo-50/50 text-slate-700 transition-colors">
                        <Settings size={18} className="text-slate-400" />
                        <span className="font-bold">Dashboard</span>
                      </button>
                      <div className="h-px bg-slate-100 my-2 mx-3" />
                      <button 
                        onClick={() => { setIsDropdownOpen(false); logout(); }}
                        className="w-full flex items-center space-x-3 px-5 py-3 hover:bg-red-50 text-red-600 transition-colors"
                      >
                        <LogOut size={18} />
                        <span className="font-black">Log Out</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="md:hidden p-2 text-slate-800 bg-slate-50 rounded-xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-slate-100 shadow-2xl overflow-hidden rounded-b-[2rem]"
          >
            <div className="container mx-auto px-6 py-10 flex flex-col space-y-8">
              <div className="grid grid-cols-1 gap-4">
                <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-black text-slate-900 flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
                  <span>Features</span>
                </a>
                <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-black text-slate-900 flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
                  <span>How it Works</span>
                </a>
                <a href="#dual" onClick={() => setIsMobileMenuOpen(false)} className="text-xl font-black text-slate-900 flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
                  <span>Partners</span>
                </a>
              </div>

              {!isAuthenticated ? (
                <div className="flex flex-col space-y-4 pt-6 border-t border-slate-100">
                  <button 
                    onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('login', 'student'); }}
                    className="w-full py-5 text-center font-black text-slate-900 border-2 border-slate-100 rounded-3xl"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={() => { setIsMobileMenuOpen(false); onOpenAuth('signup', 'student'); }}
                    className="w-full py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-100"
                  >
                    Join VIBE Platform
                  </button>
                </div>
              ) : (
                <div className="pt-6 border-t border-slate-100">
                  <div className="flex items-center space-x-4 mb-8 p-4 bg-indigo-50 rounded-3xl">
                    <img src={user?.avatar} className="w-14 h-14 rounded-2xl shadow-md border-2 border-white" alt="Avatar" />
                    <div>
                      <p className="font-black text-slate-900 text-lg leading-tight">{user?.name}</p>
                      <p className="text-sm text-indigo-600 font-bold">{user?.email}</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl">Dashboard</button>
                    <button 
                      onClick={() => { setIsMobileMenuOpen(false); logout(); }}
                      className="w-full py-4 bg-red-50 text-red-600 font-black rounded-2xl"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
