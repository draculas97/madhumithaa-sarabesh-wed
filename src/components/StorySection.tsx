import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart } from 'lucide-react';

export const StorySection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="story" className="py-20 lg:py-32 bg-gradient-cream">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="font-display text-3xl lg:text-5xl text-foreground">
            {t('Confluence Of Hearts', 'சுப சங்கமம்')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card rounded-3xl p-8 lg:p-12 shadow-card relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-gold opacity-10 blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-gold" />
                </div>
              </div>
              
              <h3 className="font-display text-xl lg:text-2xl text-maroon text-center mb-6">
                {t('The Beginning', 'ஆரம்பம்')}
              </h3>
              
              <p className="font-body text-muted-foreground text-base lg:text-lg leading-relaxed text-center">
                {t(
                  'It all began with a simple introduction arranged by our families. What started as formal conversations quickly blossomed into shared laughter, deep respect, and an undeniable connection. We soon realized our paths were meant to intertwine forever.',
                  'இவர்களின் பயணம் பெற்றோர்களின் ஏற்பாட்டின் மூலம் ஒரு எளிமையான அறிமுகத்துடன் தொடங்கியது. சம்பிரதாயமான உரையாடல்களாகத் தொடங்கிய இவற்றுக்கு இடையில் சரபேஷ் மற்றும் மதுமிதா இடையே விரைவிலேயே மகிழ்ச்சி, மரியாதையும், நிரந்தரமாக இணைந்து வாழ ஒரு புரிதலும் உண்டாயிற்று. இவர்களது பாதைகள் நிரந்தரமாக இணைக்கப்பட வேண்டும் என்பதை அவர்கள் உணர்ந்தார்கள்.'
                )}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};