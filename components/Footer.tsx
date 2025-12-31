
import React from 'react';
import { Rocket, Twitter, Linkedin, Github, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Rocket className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-bold text-slate-900">VIBE</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              The leading internship bridge for the next generation of global talent. We make career starts simple and effective.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 bg-slate-50 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors text-slate-400">
                <Twitter size={20} />
              </button>
              <button className="p-2 bg-slate-50 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors text-slate-400">
                <Linkedin size={20} />
              </button>
              <button className="p-2 bg-slate-50 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors text-slate-400">
                <Github size={20} />
              </button>
              <button className="p-2 bg-slate-50 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors text-slate-400">
                <Instagram size={20} />
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Explore</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Find Internships</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Skill Training</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Career Pathways</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Companies</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Post an Opening</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Recruiter Portal</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Vetting Process</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Support</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
          <p>© 2024 VIBE Platforms Inc. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span>All Systems Operational</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
