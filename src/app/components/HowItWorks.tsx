import { useState } from 'react';
import { Edit3, Calculator, FileUp, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

interface Step {
  number: string;
  titleKey: string;
  descKey: string;
  icon: any;
}

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const { t } = useLanguage();

  const steps: Step[] = [
    {
      number: '01',
      titleKey: 'how.step1.title',
      descKey: 'how.step1.desc',
      icon: Edit3,
    },
    {
      number: '02',
      titleKey: 'how.step2.title',
      descKey: 'how.step2.desc',
      icon: Calculator,
    },
    {
      number: '03',
      titleKey: 'how.step3.title',
      descKey: 'how.step3.desc',
      icon: FileUp,
    },
    {
      number: '04',
      titleKey: 'how.step4.title',
      descKey: 'how.step4.desc',
      icon: CreditCard,
    },
  ];

  return (
    <section id="how-it-works" className="py-32 bg-[#0d0d0d]">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Space_Mono'] text-4xl md:text-6xl font-bold text-white uppercase mb-6">
            {t('how.title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('how.subtitle')}
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B7E518] to-transparent transform -translate-y-1/2"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === index;

              return (
                <motion.div
                  key={step.number}
                  className={`relative ${index < steps.length - 1 ? 'md:after:content-[""] md:after:absolute md:after:top-12 md:after:right-[-16px] md:after:w-8 md:after:h-[2px] md:after:bg-[#B7E518] md:after:z-20' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                >
                  <div
                    className={`bg-black border-2 p-8 transition-all duration-300 relative overflow-hidden ${
                      isActive
                        ? 'border-[#B7E518] shadow-[0_0_30px_rgba(183,229,24,0.3)]'
                        : 'border-white/10'
                    }`}
                  >
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#B7E518] opacity-50"></div>

                    <div className="relative mb-6">
                      <div
                        className={`w-16 h-16 rounded-full border-2 flex items-center justify-center mb-4 transition-all duration-300 ${
                          isActive
                            ? 'border-[#B7E518] bg-[#B7E518]/10'
                            : 'border-white/20 bg-white/5'
                        }`}
                      >
                        <Icon
                          className={`transition-all duration-300 ${
                            isActive ? 'text-[#B7E518] scale-110' : 'text-white'
                          }`}
                          size={28}
                        />
                      </div>
                      <div
                        className={`font-['Space_Mono'] text-6xl font-bold absolute top-0 right-0 transition-all duration-300 ${
                          isActive ? 'text-[#B7E518]/30' : 'text-white/10'
                        }`}
                      >
                        {step.number}
                      </div>
                    </div>

                    <h3 className="font-['Space_Mono'] text-xl font-bold text-white uppercase mb-3">
                      {t(step.titleKey)}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{t(step.descKey)}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
