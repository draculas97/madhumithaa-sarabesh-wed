import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Clock, Car, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import templeBg from '@/assets/temple-bg.jpg';

export const VenueSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="venue" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            {t('Venue Details', 'இட விவரங்கள்')}
          </span>
          <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-3">
            {t('Venue', 'இடம்')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Map / Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden shadow-card"
          >
            <img
              src={templeBg}
              alt="Venue"
              className="w-full h-[300px] lg:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <a
                href="https://maps.google.com/?q=GRT+Convention+Centre+T+Nagar"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="gold" className="w-full">
                  <MapPin className="w-4 h-4" />
                  {t('Get Directions', 'வழிகளைக் காண்க')}
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-card">
              <h3 className="font-display text-2xl lg:text-3xl text-maroon mb-4">
                GRT Convention Centre
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-foreground">T Nagar, Chennai, Tamil Nadu, India</p>
                    <p className="font-body text-muted-foreground text-sm mt-1">
                      {t(
                        'Located in the heart of T Nagar, easily reachable via all cab services.',
                        'டி.நகரின் மையப்பகுதியில் அமைந்துள்ளது. எளிதாக சென்றடையலாம்.'
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-foreground">
                      {t('Time: 6:00 PM to 9:00 PM', 'நேரம்: மாலை 6 மணி முதல் 9 மணி வரை')}
                    </p>
                    <p className="font-body text-muted-foreground text-sm mt-1">
                      {t('Sunday, February 22, 2026', 'ஞாயிறு, பிப்ரவரி 22, 2026')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Car className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-foreground">
                      {t('Parking Available', 'பார்க்கிங் வசதி')}
                    </p>
                    <p className="font-body text-muted-foreground text-sm mt-1">
                      {t(
                        'Ample parking available inside the venue.',
                        'நிகழ்வு மண்டபத்தின் உள்ளே போதுமான பார்க்கிங் வசதி உள்ளது.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
