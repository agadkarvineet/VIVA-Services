import { motion } from 'motion/react';
import { Users, Globe2, Lightbulb, ShieldCheck } from 'lucide-react';

const resources = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
    title: "Firm Overview",
    content: "VIVA Services is a full-service management consulting and technology solutions firm. Our clients range from Fortune companies to emerging industry leaders. We provide expert, objective advice to help solve complex business and technology challenges."
  },
  {
    icon: <Users className="w-6 h-6 text-blue-400" />,
    title: "Our People",
    content: "At VIVA Services, our people are the difference. We have a unique combination of knowledge and business expertise, made up of servant leaders who live by our core values. Together we are committed to providing unmatched quality."
  },
  {
    icon: <Globe2 className="w-6 h-6 text-blue-400" />,
    title: "In The Community",
    content: "We serve not only our clients and employees but also our communities. We invest our time, talent, and resources into people and programs where we live and throughout the world, targeting organizations with immediate and meaningful impact."
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-blue-400" />,
    title: "Our Insights",
    content: "We believe in true partnership, from day one. Sustainable, enduring change requires a dedicated partner to produce measurable, long-lasting results that improve performance today and chart the course for tomorrow."
  }
];

export function AboutUs() {
  return (
    <section id="about" className="py-32 bg-[#020617] relative border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6">About Us</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Combining tech expertise and business intelligence to catalyze change and deliver results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden h-64 md:h-80 relative border border-slate-800"
          >
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Team collaborating" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden h-64 md:h-80 relative border border-slate-800"
          >
            <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Consulting meeting" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-indigo-900/20 mix-blend-multiply"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl hover:bg-slate-800/40 transition-colors"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6">
                {resource.icon}
              </div>
              <h3 className="text-2xl font-medium text-white mb-4">{resource.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {resource.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
