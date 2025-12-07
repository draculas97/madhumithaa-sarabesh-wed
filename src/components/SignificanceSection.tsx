import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Scroll, Heart, Users2 } from 'lucide-react';

export const SignificanceSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="significance" className="py-20 lg:py-32 bg-gradient-cream">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="font-display text-3xl lg:text-5xl text-foreground">
            {t('Significance of the Betrothal', 'நிச்சயதார்த்தத்தின் முக்கியத்துவம்')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-card border border-gold/20">
            {/* Decorative Icons */}
            <div className="flex justify-center gap-6 mb-8">
              <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center">
                <Scroll className="w-7 h-7 text-gold" />
              </div>
              <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center">
                <Heart className="w-7 h-7 text-gold" />
              </div>
              <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center">
                <Users2 className="w-7 h-7 text-gold" />
              </div>
            </div>

            <p className="font-body text-foreground text-base lg:text-lg leading-relaxed text-center">
              {t(
                'The Betrothal Ceremony (Nischayathartham or Nischayam) is a pivotal pre-wedding ritual in a Tamil Brahmin wedding. It represents the official commitment between the two families. During this event, both the bride\'s and groom\'s families gather to formally accept the relationship in the presence of elders and God. The bride\'s mother typically performs rituals for the groom, symbolizing the commencement of the new relationship. Similarly, the groom\'s family welcomes the bride by presenting her with a silk saree, jewelry, and other auspicious gifts (Seer), signifying her acceptance into their fold. This ritual is more than just a promise; it is a sacred act marking the merging of two lineages. It solidifies the spiritual and legal commitment, strengthening the path leading up to the main wedding ceremony.',
                'நிச்சயதார்த்தம் (நிச்சயம்) என்பது ஒரு தமிழ் பிராமண திருமணத்தின் முக்கிய சடங்குகளில் ஒன்றாகும். இது திருமணத்திற்கு முந்தைய உறுதிமொழியாகும். இதில் மணமகன் மற்றும் மணமகளின் குடும்பங்கள் கூடி, கடவுளின் முன்னிலையில் இந்த உறவை முறையாக ஏற்றுக்கொள்கிறார்கள். இந்த நிகழ்வில், மணமகளின் தாய், மணமகனுக்குச் சர்வ சடங்குகளையும் செய்து, இனி ஒரு புதிய உறவு தொடங்குகிறது என்று அறிவிக்கிறார். அதுபோலவே, மணமகனின் குடும்பத்தினர் மணமகளுக்கு பட்டுப் புடவை, நகைகள் மற்றும் பிற மங்களப் பொருட்களைச் சீராகக் கொடுத்து, அவளைத் தங்கள் குடும்பத்தின் ஒரு பகுதியாக வரவேற்கிறார்கள். இந்தச் சடங்கு வெறும் உறுதிமொழி மட்டுமல்ல; இது இரண்டு குடும்பங்களும் ஒன்றாக இணைகின்றன என்பதற்கான அடையாளமாகும். இது சட்டப்பூர்வமான மற்றும் ஆன்மீக உறுதிப்பாட்டின் ஆரம்பமாகும், திருமணத்திற்கு வழிவகுக்கும் பாதையை பலப்படுத்துகிறது.'
              )}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
