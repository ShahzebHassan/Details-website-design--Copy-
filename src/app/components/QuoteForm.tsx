import { useState } from 'react';
import { ArrowRight, CheckCircle2, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

export function QuoteForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  if (formSubmitted) {
    return (
      <section id="quote" className="py-32 bg-[#0d0d0d]">
        <div className="max-w-[1400px] mx-auto px-6">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-black border-2 border-[#B7E518] p-12">
              <CheckCircle2 className="text-[#B7E518] mx-auto mb-6" size={64} />
              <h2 className="font-['Space_Mono'] text-4xl font-bold text-white uppercase mb-4">
                Quote Request Received
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Thank you for your quote request. Our team will review your requirements and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="px-8 py-4 bg-[#B7E518] text-black font-bold uppercase text-sm hover:shadow-[0_0_30px_rgba(183,229,24,0.5)] transition-all duration-300"
              >
                Submit Another Quote
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="py-32 bg-[#0d0d0d]">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Space_Mono'] text-4xl md:text-6xl font-bold text-white uppercase mb-6">
            {t('form.title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('form.subtitle')}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-black border border-[#B7E518]/20 p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.pickup')}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.delivery')}
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.pallets')}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.weight')}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.length')}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.width')}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2 text-sm uppercase font-semibold">
                    {t('form.height')}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-white focus:border-[#B7E518] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-white mb-2 text-sm uppercase font-semibold">
                  Documents Upload
                </label>
                <div className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-6 text-white hover:border-[#B7E518] transition-colors cursor-pointer">
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="text-[#B7E518]" size={32} />
                    <span className="text-sm text-gray-400">Click to upload customs/clearance documents</span>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                className="group w-full md:w-auto px-10 py-4 bg-[#B7E518] text-black font-bold uppercase text-sm hover:shadow-[0_0_30px_rgba(183,229,24,0.5)] transition-all duration-300 inline-flex items-center justify-center gap-2"
                whileHover={{ y: -4 }}
              >
                {t('form.submit')}
                <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
