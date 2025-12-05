import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import gallery1 from '@/assets/gallery-1.jpg';

export const StorySection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="story" className="py-20 lg:py-32 bg-gradient-cream kolam-pattern">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            {t('Our Story', 'எங்கள் கதை')}
          </span>
          <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-3">
            {t('Our Story', 'எங்கள் கதை')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="font-display text-2xl lg:text-3xl text-maroon">
              {t('The Beginning', 'ஆரம்பம்')}
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed text-base lg:text-lg">
              {t(
                'It all began with a simple introduction arranged by our families. What started as formal conversations quickly blossomed into shared laughter, deep respect, and an undeniable connection. We soon realized our paths were meant to intertwine forever.',
                'எங்கள் குடும்பத்தினர் ஏற்பாடு செய்த ஒரு எளிய அறிமுகத்துடன் எல்லாம் தொடங்கியது. சம்பிரதாய உரையாடல்களாகத் தொடங்கியது, விரைவில் பகிரப்பட்ட சிரிப்பு, ஆழ்ந்த மரியாதை மற்றும் மறுக்க முடியாத பிணைப்பாக மலர்ந்தது. நாங்கள் என்றென்றும் பிரிக்க முடியாதவர்கள் என்பதை விரைவில் உணர்ந்தோம்.'
              )}
            </p>
            <p className="font-tamil text-gold text-lg italic">
              {t(
                'With blessings and joy, we begin a beautiful journey together.',
                'ஆசீர்வாதங்களுடனும் ஆனந்தத்துடனும் எங்களின் இனிய பயணம் தொடங்குகிறது.'
              )}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-card">
              <img
                src={gallery1}
                alt="Sarabesh & Madhumithaa"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-gold/30 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-gold/30 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
