import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import logoWhite from '../../imports/EPN___Horizontal___02___White.png';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className="bg-black border-t border-[#B7E518]/20 pt-20 pb-8">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="mb-6">
              <img src={logoWhite} alt="Euro Pallet Network" className="h-12" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t('footer.about-text')}
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#B7E518] flex items-center justify-center transition-colors duration-300">
                <Facebook className="text-white hover:text-[#B7E518] transition-colors" size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#B7E518] flex items-center justify-center transition-colors duration-300">
                <Twitter className="text-white hover:text-[#B7E518] transition-colors" size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#B7E518] flex items-center justify-center transition-colors duration-300">
                <Linkedin className="text-white hover:text-[#B7E518] transition-colors" size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-['Space_Mono'] text-white uppercase mb-6 text-sm">{t('footer.services')}</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">{t('nav.services')}</a></li>
              <li><a href="#coverage" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">{t('nav.coverage')}</a></li>
              <li><a href="#how-it-works" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">{t('nav.how-it-works')}</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">{t('nav.about')}</a></li>
              <li><a href="#quote" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">{t('header.get-quote')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Space_Mono'] text-white uppercase mb-6 text-sm">{t('footer.resources')}</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Space_Mono'] text-white uppercase mb-6 text-sm">{t('footer.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="text-[#B7E518] mt-1 flex-shrink-0" size={18} />
                <a href="mailto:info@europalletnetwork.com" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">info@europalletnetwork.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-[#B7E518] mt-1 flex-shrink-0" size={18} />
                <a href="tel:+441234567890" className="text-gray-400 hover:text-[#B7E518] transition-colors text-sm">+44 (0) 1234 567890</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-[#B7E518] mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-400 text-sm">United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© 2026 Euro Pallet Network. {t('footer.rights')}</p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-[#B7E518] transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-[#B7E518] transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-[#B7E518] transition-colors text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
