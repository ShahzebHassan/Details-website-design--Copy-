import { Globe2, Calculator, Package, FileText, Building2, User, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface Service {
  titleKey: string;
  descKey: string;
  icon: any;
}

export function Services() {
  const { t } = useLanguage();

  const services: Service[] = [
    {
      titleKey: 'services.cross-border.title',
      descKey: 'services.cross-border.desc',
      icon: Globe2,
    },
    {
      titleKey: 'services.uk.title',
      descKey: 'services.uk.desc',
      icon: Package,
    },
    {
      titleKey: 'services.instant.title',
      descKey: 'services.instant.desc',
      icon: Calculator,
    },
    {
      titleKey: 'services.tracking.title',
      descKey: 'services.tracking.desc',
      icon: User,
    },
    {
      titleKey: 'services.customs.title',
      descKey: 'services.customs.desc',
      icon: FileText,
    },
    {
      titleKey: 'services.warehouse.title',
      descKey: 'services.warehouse.desc',
      icon: Building2,
    },
  ];

  return (
    <section id="services" className="py-32 bg-black">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Space_Mono'] text-4xl md:text-6xl font-bold text-white uppercase mb-6">
            {t('services.title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.titleKey}
                className="group relative bg-[#0d0d0d] border border-white/10 p-8 overflow-hidden hover:border-[#B7E518] transition-all duration-500 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
              >
                <div className="absolute top-0 right-0 w-2 h-2 bg-[#B7E518]"></div>
                <div className="absolute bottom-0 left-0 w-0 h-0 bg-[#B7E518]/5 group-hover:w-full group-hover:h-full transition-all duration-500"></div>

                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600')`,
                  }}
                ></div>

                <div className="relative z-10">
                  <div className="mb-6 transition-transform duration-300 group-hover:-translate-y-2">
                    <Icon className="text-[#B7E518] mb-4" size={40} />
                  </div>

                  <h3 className="font-['Space_Mono'] text-xl font-bold text-white uppercase mb-3">
                    {t(service.titleKey)}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {t(service.descKey)}
                  </p>

                  <div className="flex items-center gap-2 text-[#B7E518] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-semibold uppercase">Learn More</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
