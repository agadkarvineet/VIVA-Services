import { ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-800/50 pt-32 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-3xl p-10 md:p-16 flex flex-col items-center text-center mb-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6 relative z-10 max-w-2xl">Ready to engineer your next phase of growth?</h2>
          <p className="text-blue-100 mb-10 relative z-10 max-w-xl text-lg">We strictly limit our client roster to ensure maximum results. Book a strategy call to see if we're a fit.</p>
          
          <a href="mailto:contact@vivaservices.com" className="relative z-10 flex items-center gap-2 bg-white text-blue-950 px-8 py-4 rounded-full text-base font-bold hover:scale-105 transition-transform">
            Book Your Strategy Call
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
              <span className="text-white font-bold text-xs">V</span>
            </div>
            <span className="font-bold text-slate-300">VIVA Services</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>

          <div className="text-right">
            <div>&copy; {new Date().getFullYear()} VIVA Services. All rights reserved.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
