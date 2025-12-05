import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Heart, Users } from 'lucide-react';

const rituals = [
  {
    number: '01',
    nameEn: 'Welcome & Aarthi',
    nameTa: 'வரவேற்பு & ஆரத்தி',
    descEn: 'Families welcome the guests with warmth and traditional blessings.',
    descTa: 'பாரம்பரியத்துடன் இனிய வரவேற்பும் ஆரத்தியும் வழங்கப்படும்.',
    icon: Sparkles,
  },
  {
    number: '02',
    nameEn: 'Nichayathartham',
    nameTa: 'நிச்சயதார்த்தம்',
    descEn: 'The formal engagement announcement between both families.',
    descTa: 'இரு குடும்பங்களும் மணநிச்சயத்தை அதிகாரப்பூர்வமாக அறிவிக்கும் நிகழ்வு.',
    icon: Users,
  },
  {
    number: '03',
    nameEn: 'Ring Exchange',
    nameTa: 'மோதிரம் பரிமாற்றம்',
    descEn: 'The couple exchange rings as a promise of love and togetherness.',
    descTa: 'இருவரும் அன்பின் அடையாளமாக மோதிரங்களை பரிமாறிக் கொள்கிறார்கள்.',
    icon: Heart,
  },
];

export const RitualsSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="rituals" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            {t('The Sacred Rituals', 'புனித சடங்குகள்')}
          </span>
          <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-3">
            {t('Rituals', 'சடங்குகள்')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {rituals.map((ritual, index) => (
            <motion.div
              key={ritual.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-card text-center group hover:shadow-gold transition-all duration-500">
                {/* Number Badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-gold rounded-full flex items-center justify-center shadow-gold">
                  <span className="font-display text-charcoal font-bold text-sm">
                    {ritual.number}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 mx-auto mt-4 mb-4 bg-cream rounded-full flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                  <ritual.icon className="w-8 h-8 text-gold" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl lg:text-2xl text-foreground mb-1">
                  {t(ritual.nameEn, ritual.nameTa)}
                </h3>
                <p className="font-tamil text-gold text-sm mb-4">
                  ({t(ritual.nameTa, ritual.nameEn)})
                </p>
                <p className="font-body text-muted-foreground text-sm leading-relaxed">
                  {t(ritual.descEn, ritual.descTa)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12 font-body text-muted-foreground italic"
        >
          {t(
            'Followed by Blessings and Dinner',
            'அதனைத் தொடர்ந்து ஆசீர்வாதமும் விருந்தும்'
          )}
        </motion.p>
      </div>
    </section>
  );
};
