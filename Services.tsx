import { motion } from 'motion/react';
import { Target, Lightbulb, TrendingUp, Zap } from 'lucide-react';

const services = [
  {
    icon: <Target className="w-6 h-6 text-blue-400" />,
    title: "Implementations & Upgrades",
    description: "End-to-end PeopleSoft HCM implementations and seamless upgrades to ensure your enterprise stays on the latest, most secure releases."
  },
  {
    icon: <Zap className="w-6 h-6 text-blue-400" />,
    title: "Application Customization",
    description: "Tailor your PeopleSoft modules including HR Benefits, Time and Labor, Payroll, and ELM to fit your exact organizational workflows."
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-blue-400" />,
    title: "Custom Reporting & Analytics",
    description: "Build robust, insightful new reports across all your PeopleSoft HCM data to drive strategic human capital decisions."
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-blue-400" />,
    title: "Testing & Quality Assurance",
    description: "Rigorous testing methodologies for your PeopleSoft environments to ensure compliance, accurate payroll runs, and flawless go-lives."
  }
];

export function Services() {
  return (
    <section id="services" className="py-32 bg-[#020617] relative border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:w-2/3">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">Strategic capabilities for your workforce.</h2>
          <p className="text-lg text-slate-400">We don't just give advice. We analyze your core infrastructure and build robust, secure systems that allow your organization to scale efficiently.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 backdrop-blur-md p-8 rounded-3xl hover:bg-slate-800/50 transition-colors"
            >
              <div className="w-12 h-12 bg-[#020617] border border-slate-800 rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
