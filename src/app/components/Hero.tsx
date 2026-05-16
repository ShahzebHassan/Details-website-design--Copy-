import { ArrowRight, Package2, Globe, Calculator } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`,
          filter: 'grayscale(60%) brightness(0.4)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
      </div>

      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#B7E518"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        <motion.line
          x1="10%"
          y1="30%"
          x2="90%"
          y2="70%"
          stroke="#B7E518"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.line
          x1="20%"
          y1="60%"
          x2="80%"
          y2="40%"
          stroke="#B7E518"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-['Space_Mono'] text-5xl md:text-7xl lg:text-8xl font-bold text-white uppercase mb-6 tracking-tight whitespace-pre-line">
            {t('hero.title')}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="#quote"
              className="group px-8 py-4 bg-[#B7E518] text-black font-bold uppercase text-sm hover:shadow-[0_0_30px_rgba(183,229,24,0.5)] transition-all duration-300 inline-flex items-center gap-2"
              whileHover={{ y: -4 }}
            >
              {t('hero.cta-quote')}
              <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
            </motion.a>
            <motion.a
              href="#how-it-works"
              className="px-8 py-4 border-2 border-white text-white font-bold uppercase text-sm hover:border-[#B7E518] hover:text-[#B7E518] transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              {t('hero.cta-network')}
            </motion.a>
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <motion.div
            className="bg-black/60 backdrop-blur-md border border-[#B7E518]/30 p-6 hover:border-[#B7E518] transition-all duration-300 hover:translate-y-[-4px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Calculator className="text-[#B7E518]" size={20} />
              <span className="text-[#B7E518] text-xs uppercase font-bold">{t('stats.instant-label')}</span>
            </div>
            <p className="text-white font-['Space_Mono'] text-lg">{t('stats.instant')}</p>
          </motion.div>

          <motion.div
            className="bg-black/60 backdrop-blur-md border border-[#B7E518]/30 p-6 hover:border-[#B7E518] transition-all duration-300 hover:translate-y-[-4px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Globe className="text-[#B7E518]" size={20} />
              <span className="text-[#B7E518] text-xs uppercase font-bold">{t('stats.cross-border-label')}</span>
            </div>
            <p className="text-white font-['Space_Mono'] text-lg">{t('stats.cross-border')}</p>
          </motion.div>

          <motion.div
            className="bg-black/60 backdrop-blur-md border border-[#B7E518]/30 p-6 hover:border-[#B7E518] transition-all duration-300 hover:translate-y-[-4px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Package2 className="text-[#B7E518]" size={20} />
              <span className="text-[#B7E518] text-xs uppercase font-bold">{t('stats.warehouses-label')}</span>
            </div>
            <p className="text-white font-['Space_Mono'] text-lg">{t('stats.warehouses')}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
