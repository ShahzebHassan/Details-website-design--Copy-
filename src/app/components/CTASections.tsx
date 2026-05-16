import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import logoLime from '../../imports/EPN___Primary___03___Lime.png';

export function NetworkMemberCTA() {
  const { t } = useLanguage();

  return (
    <section id="members" className="py-32 bg-[#0d0d0d] relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920')`,
          filter: 'grayscale(100%)',
        }}
      ></div>

      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-[#B7E518]/10 to-transparent"></div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-['Space_Mono'] text-5xl md:text-7xl font-bold text-white uppercase mb-6 leading-tight">
              {t('cta.member.title')}
            </h2>

            <p className="text-gray-300 text-xl mb-10 leading-relaxed">
              {t('cta.member.desc')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#quote"
                className="group px-8 py-4 bg-[#B7E518] text-black font-bold uppercase text-sm hover:shadow-[0_0_30px_rgba(183,229,24,0.5)] transition-all duration-300 inline-flex items-center justify-center gap-2"
                whileHover={{ x: 4 }}
              >
                {t('cta.member.button')}
                <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function FinalQuoteCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-32 bg-black relative overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="#B7E518"
          strokeWidth="2"
          strokeDasharray="10,5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-8">
            <img src={logoLime} alt="EPN Logo" className="h-20 mx-auto" />
          </div>

          <h2 className="font-['Space_Mono'] text-5xl md:text-7xl font-bold text-white uppercase mb-6 leading-tight">
            {t('cta.quote.title')}
          </h2>

          <p className="text-gray-300 text-xl mb-12 leading-relaxed">
            {t('cta.quote.desc')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#contact"
              className="group px-10 py-5 bg-[#B7E518] text-black font-bold uppercase text-base hover:shadow-[0_0_40px_rgba(183,229,24,0.6)] transition-all duration-300 inline-flex items-center justify-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              {t('cta.quote.button')}
              <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={22} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
