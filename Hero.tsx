import { motion } from 'motion/react';
import { ArrowRight, BarChart3, TrendingUp, Users } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotateY: [0, 360],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mx-auto w-24 h-24 mb-10 relative flex items-center justify-center perspective-1000"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl rotate-45 opacity-30 blur-xl animate-pulse"></div>
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl border border-white/20 z-10">
            <span className="text-white font-black text-4xl tracking-tighter shadow-sm">V</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/40 border border-slate-800 backdrop-blur-md text-slate-300 text-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Accepting new clients for Q3
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-light tracking-tight text-white max-w-4xl mx-auto leading-tight"
        >
          Empower your workforce with <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">PeopleTools & HCM</span> Solutions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto"
        >
          VIVA Services helps modern enterprises optimize Human Capital Management, modernize legacy PeopleSoft architectures, and secure mission-critical HR systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="mailto:contact@vivaservices.com" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 border border-slate-700 text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-slate-700 transition-colors">
            Book Strategy Call
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 pt-10 border-t border-slate-800/50 grid grid-cols-2 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-400" />
              8.5%
            </div>
            <div className="text-sm text-slate-500">IT Consulting CAGR</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
              <Users className="w-6 h-6 text-blue-400" />
              $450B+
            </div>
            <div className="text-sm text-slate-500">Global Market Size</div>
          </div>
          <div className="flex flex-col items-center col-span-2 md:col-span-1">
            <div className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-indigo-400" />
              70%+
            </div>
            <div className="text-sm text-slate-500">Enterprise Cloud Adoption</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
