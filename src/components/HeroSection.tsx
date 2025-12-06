import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { CountdownTimer } from './CountdownTimer';
import heroImage from '@/assets/hero-couple.jpg';

export const HeroSection = () => {
  const { t } = useLanguage();

  const scrollToRSVP = () => {
    const element = document.getElementById('rsvp');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Sarabesh & Madhumithaa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-4"
        >
          <span className="text-gold-light font-tamil text-lg lg:text-xl tracking-widest">
            {t('சுப முகூர்த்தம்', 'சுப முகூர்த்தம்')}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl text-cream mb-2 tracking-wide"
        >
          {t('SARABESH & MADHUMITHAA', 'சரபேஷ் & மதுமிதா')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-tamil text-cream/80 text-base lg:text-lg mb-2"
        >
          {t('நிச்சயதார்த்த விழா', 'Engagement Ceremony')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-cream/70 font-body text-sm lg:text-base mb-8 space-y-1"
        >
          <p>{t('Sunday, Feb 22, 2026', 'ஞாயிற்றுக்கிழமை, பிப்ரவரி 22, 2026')}</p>
          <p>{t('GRT Convention Centre, Chennai, India', 'GRT Convention Centre, சென்னை, இந்தியா')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button variant="hero" size="xl" onClick={scrollToRSVP}>
            {t('RSVP', 'வருகையை உறுதி செய்க')}
          </Button>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 lg:mt-16"
        >
          <CountdownTimer targetDate="2026-02-22T18:00:00" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-cream/40 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-cream/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
