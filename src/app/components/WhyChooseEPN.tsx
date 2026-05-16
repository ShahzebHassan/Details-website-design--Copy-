import { motion } from 'motion/react';
import { Calculator, Package2, DollarSign, Globe2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export function WhyChooseEPN() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Calculator,
      titleKey: 'why.online.title',
      descKey: 'why.online.desc'
    },
    {
      icon: Package2,
      titleKey: 'why.pallet.title',
      descKey: 'why.pallet.desc'
    },
    {
      icon: DollarSign,
      titleKey: 'why.transparent.title',
      descKey: 'why.transparent.desc'
    },
    {
      icon: Globe2,
      titleKey: 'why.network.title',
      descKey: 'why.network.desc'
    },
  ];

  return (
    <section id="about" className="py-32 bg-black">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Space_Mono'] text-4xl md:text-6xl font-bold text-white uppercase mb-6">
            {t('why.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.titleKey}
                className="group relative bg-[#0d0d0d] border border-white/10 p-8 hover:border-[#B7E518] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ y: -4 }}
              >
                <div className="absolute top-0 right-0 w-2 h-2 bg-[#B7E518]"></div>

                <div className="mb-6">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#B7E518]/10 border border-[#B7E518]/30 group-hover:bg-[#B7E518]/20 transition-all duration-300 mb-4">
                    <Icon className="text-[#B7E518] group-hover:scale-110 transition-transform duration-300" size={32} />
                  </div>
                </div>

                <h3 className="font-['Space_Mono'] text-xl font-bold text-white uppercase mb-3">
                  {t(benefit.titleKey)}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {t(benefit.descKey)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
