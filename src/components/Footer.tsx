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
            {t('With Best Compliments From', 'அன்பான வாழ்த்துக்களுடன்')}
          </span>
          
          <h3 className="font-tamil text-gold text-lg mt-4">
            அம்படள் அவழ்மதளை:
          </h3>
          
          <h2 className="font-display text-3xl lg:text-4xl text-cream mt-4">
            B Sriram & Subha Sriram
          </h2>
          
          <p className="font-body text-cream/70 mt-4 max-w-md mx-auto">
            {t(
              'We eagerly await your gracious presence.',
              'உங்கள் வருகையை ஆவலுடன் எதிர்பார்க்கிறோம்.'
            )}
          </p>

          <p className="font-tamil text-cream/60 mt-2">
            ஆம்கல் வருனைய அபட்டள தெச்சத்கசறரம்.
          </p>

          <div className="mt-8 flex justify-center">
            <Sparkles className="w-6 h-6 text-gold animate-pulse" />
          </div>

          <div className="mt-10 pt-8 border-t border-cream/10">
            <p className="font-body text-cream/40 text-sm">
              {t(
                'Created with love for Sarabesh & Madhumithaa',
                'சரபேஷ் & மதுமிதாவுக்காக அன்புடன் உருவாக்கப்பட்டது'
              )}
            </p>
            <p className="font-tamil text-cream/30 text-xs mt-2">
              நிச்சயதார்த்தம் • 22 பிப்ரவரி 2026
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
