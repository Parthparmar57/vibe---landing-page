
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Sparkles, Loader2 } from 'lucide-react';

const AiAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Act as VIBE Career Assistant. User asks: "${query}". Help them find internship advice, career paths, or skill suggestions based on VIBE platform goals (connecting students and companies). Keep it encouraging and under 150 words.`,
      });
      setResponse(result.text || "I couldn't generate a tip right now. Try asking about software or design internships!");
    } catch (error) {
      console.error(error);
      setResponse("Our AI advisor is currently taking a break. Please try again in a moment!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-white">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-indigo-600 p-10 text-white flex flex-col justify-center">
              <div className="mb-6 bg-white/20 w-16 h-16 rounded-3xl flex items-center justify-center">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">VIBE AI Advisor</h3>
              <p className="text-indigo-100">Get instant career path suggestions and internship application tips powered by Gemini.</p>
            </div>
            
            <div className="md:w-2/3 p-10">
              <form onSubmit={handleAsk} className="relative mb-8">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. How do I get a remote UX internship?"
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all pr-14"
                />
                <button 
                  disabled={isLoading}
                  className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center"
                >
                  {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                </button>
              </form>

              <AnimatePresence mode="wait">
                {response ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-6 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-start space-x-4"
                  >
                    <div className="bg-white p-2 rounded-lg shadow-sm">
                      <Bot className="text-indigo-600" size={20} />
                    </div>
                    <div className="text-slate-700 text-sm leading-relaxed italic">
                      {response}
                    </div>
                  </motion.div>
                ) : (
                  !isLoading && (
                    <div className="flex flex-wrap gap-2">
                      {["Resume tips", "Software roles", "Networking", "Interview prep"].map((hint) => (
                        <button 
                          key={hint}
                          onClick={() => setQuery(`Give me some ${hint.toLowerCase()} advice.`)}
                          className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold hover:bg-indigo-100 hover:text-indigo-600 transition-all"
                        >
                          {hint}
                        </button>
                      ))}
                    </div>
                  )
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiAssistant;
