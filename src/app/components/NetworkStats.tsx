import { motion } from 'motion/react';
import { TrendingUp, Zap, Globe2, Package } from 'lucide-react';

interface StatProps {
  number: string;
  label: string;
  description: string;
  icon: any;
  delay: number;
}

function StatCard({ number, label, description, icon: Icon, delay }: StatProps) {
  return (
    <motion.div
      className="group relative bg-[#0d0d0d] p-8 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#B7E518]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="absolute top-0 right-0 w-32 h-32 bg-[#B7E518]/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="w-14 h-14 bg-[#B7E518]/10 border-2 border-[#B7E518]/20 flex items-center justify-center group-hover:border-[#B7E518] group-hover:bg-[#B7E518]/20 transition-all duration-300">
            <Icon className="text-[#B7E518]" size={28} />
          </div>
          <div className="text-right">
            <div className="font-['Space_Mono'] text-5xl font-bold text-[#B7E518] leading-none">
              {number}
            </div>
          </div>
        </div>

        <h3 className="font-['Space_Mono'] text-white text-lg uppercase mb-2 tracking-wide">
          {label}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {description}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#B7E518]/0 via-[#B7E518] to-[#B7E518]/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
    </motion.div>
  );
}

export function NetworkStats() {
  const stats = [
    {
      number: '6',
      label: 'Countries',
      description: 'Connected across Europe with instant pallet delivery to UK',
      icon: Globe2,
    },
    {
      number: '24/7',
      label: 'Instant Quotes',
      description: 'Get transparent pricing online anytime, anywhere',
      icon: Zap,
    },
    {
      number: '100%',
      label: 'Cross-Border',
      description: 'Specialized in EU to UK pallet freight movement',
      icon: TrendingUp,
    },
    {
      number: '∞',
      label: 'Pallet Based',
      description: 'No minimum shipment size - from 1 pallet to full loads',
      icon: Package,
    },
  ];

  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(183,229,24,0.05),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(183,229,24,0.05),transparent_50%)]"></div>
      </div>

      <svg className="absolute inset-0 w-full h-full opacity-5 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="stats-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#B7E518" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#stats-grid)" />
      </svg>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-4 py-2 bg-[#B7E518]/10 border border-[#B7E518]/20 mb-4">
            <span className="text-[#B7E518] font-['Space_Mono'] font-bold uppercase text-xs tracking-wider">
              Network Advantage
            </span>
          </div>
          <h2 className="font-['Space_Mono'] text-4xl md:text-5xl font-bold text-white uppercase mb-4">
            By The Numbers
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Delivering excellence through our specialized pallet network
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              number={stat.number}
              label={stat.label}
              description={stat.description}
              icon={stat.icon}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
