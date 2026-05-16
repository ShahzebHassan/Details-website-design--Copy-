import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import logoPrimary from '../../imports/EPN___Primary___02___White.png';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.coverage'), href: '#coverage' },
    { label: t('nav.how-it-works'), href: '#how-it-works' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md py-3'
          : 'bg-black/50 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <img
            src={logoPrimary}
            alt="EPN"
            className="h-10 md:h-12 w-auto"
          />
          <div className="hidden md:block">
            <div className="font-['Space_Mono'] text-white uppercase tracking-tight text-xs leading-tight">
              Euro Pallet<br />Network
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white hover:text-[#B7E518] transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#B7E518] group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          <a
            href="#quote"
            className="hidden md:block px-6 py-3 bg-[#B7E518] text-black font-semibold uppercase text-sm hover:bg-black hover:text-[#B7E518] border-2 border-[#B7E518] transition-all duration-300"
          >
            {t('header.get-quote')}
          </a>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-[#B7E518]/20">
          <nav className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white hover:text-[#B7E518] transition-colors py-2 border-b border-white/10"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              className="px-6 py-3 bg-[#B7E518] text-black font-semibold uppercase text-sm text-center mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t('header.get-quote')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
