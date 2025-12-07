import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Heart, Users } from 'lucide-react';

const rituals = [
  {
    number: '01',
    nameEn: 'Pravēśa Vaibhavam & Aarthi',
    nameTa: 'ப்ரவேச வைபவம் மற்றும் ஆரத்தி',
    descEn: 'Families welcome the guests with warmth and traditional blessings.',
    descTa: 'பாரம்பரிய ஆரத்தி மற்றும் இசை வரவேற்பு.',
    icon: Sparkles,
  },
  {
    number: '02',
    nameEn: 'Betrothal',
    nameTa: 'நிச்சயதார்த்தம்',
    descEn: 'A function where promises are exchanged formally amidst the gathering between the families of the bride and groom. Lagna Patrikai is read declaring the details of the wedding including date and time.',
    descTa: 'மணமகள் மற்றும் மணமகனின் குடும்பங்கள் கூடி, உறுதிமொழிகளை முறைப்படி பரிமாறிக் கொள்ளும் விழா. லக்னப் பத்திரிகை வாசிக்கப்பட்டு, திருமண தேதி மற்றும் நேரம் உட்பட அனைத்து விவரங்களும் அறிவிக்கப்படுகின்றன.',
    icon: Users,
  },
  {
    number: '03',
    nameEn: 'A Token of Love',
    nameTa: 'அடையாளப் பரிமாற்றம்',
    descEn: 'In a formal commitment ceremony, families exchange gifts. This meaningful exchange publicly solidifies their agreement and serves as a lasting token of their shared future.',
    descTa: 'இரு குடும்பங்களும் பரிசுகளைப் பரிமாறிக் கொள்வார்கள். இந்த அர்த்தமுள்ள பரிமாற்றம் அவர்களின் ஒப்பந்தத்தை பகிரங்கமாக உறுதிப்படுத்துகிறது மற்றும் அவர்களின் பகிரப்பட்ட எதிர்காலத்திற்கான நீடித்த அடையாளமாக அமைகிறது.',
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
          <h2 className="font-display text-3xl lg:text-5xl text-foreground">
            {t('The Sacred Rituals', 'புனித சடங்குகள்')}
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
              <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-card text-center group hover:shadow-gold transition-all duration-500 h-full">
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
                <h3 className="font-display text-lg lg:text-xl text-foreground mb-3">
                  {t(ritual.nameEn, ritual.nameTa)}
                </h3>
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
            'இதனைத் தொடர்ந்து விருந்து மற்றும் ஆசீர்வாதங்கள்.'
          )}
        </motion.p>
      </div>
    </section>
  );
};
