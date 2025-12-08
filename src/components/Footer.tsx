import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer className="bg-gradient-dark py-16 lg:py-24 text-cream" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            {t('With Best Wishes', 'வாழ்த்துக்களுடன்')}
          </span>
          
          <h2 className="font-display text-3xl lg:text-4xl text-cream mt-4">
            B Sriram & Subha Sriram
          </h2>
          
          <p className="font-tamil text-gold italic mt-6 text-lg">
            {t(
              'We eagerly await your gracious presence.',
              'உங்கள் வருகையை ஆவலுடன் எதிர்பார்க்கிறோம்.'
            )}
          </p>

          <div className="mt-8 flex justify-center">
            <Sparkles className="w-6 h-6 text-gold animate-pulse" />
          </div>

          <div className="mt-10 pt-8 border-t border-cream/10 space-y-2">
            <p className="font-tamil text-cream/30 text-sm">
              {t('Betrothal', 'நிச்சயதார்த்தம்')} • 22 {t('February', 'பிப்ரவரி')} 2026
            </p>
            <p className="text-cream/20 text-xs tracking-wide">
              {t('Nallur Ashtabuja Mahakali Thunai', 'நல்லூர் அஷ்டபுஜ மகா காளி துணை')}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
