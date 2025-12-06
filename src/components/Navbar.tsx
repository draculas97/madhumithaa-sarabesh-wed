import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const navItems = [
  { id: 'story', en: 'Our Story', ta: 'எங்கள் கதை' },
  { id: 'rituals', en: 'Rituals', ta: 'சடங்குகள்' },
  { id: 'gallery', en: 'Gallery', ta: 'புகைப்படங்கள்' },
  { id: 'gifts', en: 'Gifts', ta: 'பரிசுகள்' },
  { id: 'venue', en: 'Venue', ta: 'இடம்' },
  { id: 'rsvp', en: 'RSVP', ta: 'வருகையை உறுதி செய்க' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <motion.a
            href="#"
            className={`font-tamil text-xl lg:text-2xl font-semibold transition-colors ${
              isScrolled ? 'text-maroon' : 'text-cream'
            }`}
            whileHover={{ scale: 1.02 }}
          >
            ச&ம
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-body text-sm tracking-wide transition-colors hover:text-gold ${
                  isScrolled ? 'text-foreground' : 'text-cream/90'
                }`}
              >
                {t(item.en, item.ta)}
              </button>
            ))}
          </div>

          {/* Language Toggle & Mobile Menu */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              className={`flex items-center gap-2 ${
                isScrolled ? 'text-foreground hover:text-gold' : 'text-cream hover:text-gold-light'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium">
                {language === 'en' ? 'தமிழ்/EN' : 'EN/தமிழ்'}
              </span>
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 ${
                isScrolled ? 'text-foreground' : 'text-cream'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream/98 backdrop-blur-md border-t border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="py-3 text-left font-body text-foreground hover:text-gold transition-colors"
                >
                  {t(item.en, item.ta)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
