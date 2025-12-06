import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Check, Send } from 'lucide-react';

export const RSVPSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '1',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast({
        title: t('Please enter your name', 'உங்கள் பெயரை உள்ளிடவும்'),
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    toast({
      title: t('Thank you!', 'நன்றி!'),
      description: t(
        'Your attendance has been confirmed.',
        'உங்கள் வருகை உறுதி செய்யப்பட்டது.'
      ),
    });
  };

  return (
    <section id="rsvp" className="py-20 lg:py-32 bg-gradient-cream kolam-pattern">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            {t('Confirm Your Presence', 'வருகையை உறுதி செய்க')}
          </span>
          <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-3">
            {t('RSVP', 'வருகையை உறுதி செய்க')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
          <p className="font-body text-muted-foreground mt-4">
            {t(
              'We kindly request your confirmation by Feb 15, 2026.',
              'தயவுசெய்து பிப்ரவரி 15, 2026-க்குள் உங்கள் வருகையை உறுதி செய்யுங்கள்.'
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-card border border-border">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-body text-sm text-muted-foreground mb-2">
                    {t('Full Name', 'உங்கள் பெயர்')} *
                  </label>
                  <Input
                    type="text"
                    placeholder={t('Your Name', 'உங்கள் பெயர்')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background border-border focus:border-gold focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="block font-body text-sm text-muted-foreground mb-2">
                    {t('Phone Number', 'தொலைபேசி எண்')}
                  </label>
                  <Input
                    type="tel"
                    placeholder={t('Your Phone Number', 'உங்கள் தொலைபேசி எண்')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-background border-border focus:border-gold focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="block font-body text-sm text-muted-foreground mb-2">
                    {t('Number of Guests', 'வருபவர்களின் எண்ணிக்கை')}
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="bg-background border-border focus:border-gold focus:ring-gold"
                  />
                </div>

                <div>
                  <label className="block font-body text-sm text-muted-foreground mb-2">
                    {t('Message (Optional)', 'அன்பான வாழ்த்துச் செய்தி (விரும்பினால்)')}
                  </label>
                  <Input
                    type="text"
                    placeholder={t('Your message', 'உங்கள் வாழ்த்துச் செய்தி')}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background border-border focus:border-gold focus:ring-gold"
                  />
                </div>

                <Button
                  type="submit"
                  variant="rsvp"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full"
                      />
                      {t('Confirming...', 'உறுதி செய்யப்படுகிறது...')}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      {t('Confirm Attendance', 'வருகையை உறுதி செய்')}
                    </span>
                  )}
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-2">
                  {t('Response Submitted!', 'பதில் சமர்ப்பிக்கப்பட்டது!')}
                </h3>
                <p className="font-body text-muted-foreground">
                  {t('Thank you for confirming your attendance.', 'உங்கள் வருகையை உறுதிப்படுத்தியதற்கு நன்றி.')}
                </p>
              </motion.div>
            )}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center mt-8 font-body text-sm text-muted-foreground"
          >
            {t('With Best Wishes:', 'வாழ்த்துக்களுடன்:')}{' '}
            <span className="text-foreground font-medium">B Sriram & Subha Sriram</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-4 font-tamil text-gold italic"
          >
            {t(
              'We eagerly await your gracious presence.',
              'உங்கள் வருகையை ஆவலுடன் எதிர்பார்க்கிறோம்.'
            )}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
