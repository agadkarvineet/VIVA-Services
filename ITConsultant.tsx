import { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, FileText, Send, Loader2 } from 'lucide-react';
import Markdown from 'react-markdown';

export function ITConsultant() {
  const [infrastructure, setInfrastructure] = useState('');
  const [userQuery, setUserQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!infrastructure.trim()) {
      setError('Please provide your IT infrastructure data.');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ infrastructure, userQuery }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to analyze infrastructure.');
      
      setResult(data.result);
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="consulting" className="py-32 bg-[#020617] relative border-t border-slate-800/50 overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/40 border border-slate-800 backdrop-blur-md text-blue-400 text-sm mb-6">
            <Bot className="w-4 h-4" />
            AI-Powered Assessment
          </div>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">Upload your HCM architecture. <br /><span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Get strategic clarity.</span></h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Paste your tech stack, PeopleSoft architecture, or HR systems details. Our proprietary AI, trained on elite enterprise HCM systems, will provide an immediate assessment.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Input Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-md"
          >
            <form onSubmit={handleConsult} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Your Goals / Questions</label>
                <input
                  type="text"
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  placeholder="e.g. How can I optimize my PeopleSoft upgrade and improve payroll performance?"
                  className="w-full bg-[#020617] border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">HCM Data / Architecture (Paste Text)</label>
                <div className="relative">
                  <textarea
                    value={infrastructure}
                    onChange={(e) => setInfrastructure(e.target.value)}
                    placeholder="System: PeopleSoft HCM 9.2&#10;Database: Oracle 19c&#10;Employees: 15,000&#10;Modules: Core HR, Payroll, Benefits&#10;Pain points: Slow payroll processing during peak hours"
                    rows={8}
                    className="w-full bg-[#020617] border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors font-mono text-sm"
                  ></textarea>
                  <FileText className="absolute right-4 top-4 w-5 h-5 text-slate-600" />
                </div>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Infrastructure...
                  </>
                ) : (
                  <>
                    Generate Technical Roadmap
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Results Area */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 backdrop-blur-md flex flex-col h-full min-h-[500px]"
          >
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-800">
              <h3 className="text-xl font-medium text-white">Consulting Output</h3>
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${result ? 'bg-green-400' : 'bg-slate-500'}`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${result ? 'bg-green-500' : 'bg-slate-500'}`}></span>
                </span>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">
                  {result ? 'Analysis Complete' : 'Awaiting Data'}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center animate-pulse">
                    <Bot className="w-6 h-6 text-blue-400" />
                  </div>
                  <p className="text-sm animate-pulse">Running advanced architecture models...</p>
                </div>
              ) : result ? (
                <div className="prose prose-invert prose-slate max-w-none prose-headings:font-light prose-headings:tracking-tight prose-a:text-blue-400 prose-p:leading-relaxed text-sm">
                  <Markdown>{result}</Markdown>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4 opacity-50">
                  <FileText className="w-12 h-12 stroke-1" />
                  <p className="text-sm text-center max-w-xs">Output will appear here once your HCM data has been processed.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
