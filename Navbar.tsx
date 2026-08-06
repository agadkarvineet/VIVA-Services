import { motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
            <span className="text-white font-bold text-xl">V</span>
          </div>
          <span className="text-xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">VIVA SERVICES</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors">Services</a>
          <a href="#about" className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors">About Us</a>
          
          <a href="mailto:contact@vivaservices.com" className="flex items-center gap-2 bg-slate-800 border border-slate-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-700 transition-colors">
            Book Strategy Call
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <button 
          className="md:hidden text-slate-400"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#020617] border-b border-slate-800/50 px-6 py-4 space-y-4"
        >
          <a href="#services" className="block text-sm font-medium text-slate-400 hover:text-slate-100">Services</a>
          <a href="#about" className="block text-sm font-medium text-slate-400 hover:text-slate-100">About Us</a>
          <a href="mailto:contact@vivaservices.com" className="w-full flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold mt-4 hover:bg-slate-700 transition-colors">
            Book Strategy Call
          </a>
        </motion.div>
      )}
    </nav>
  );
}
