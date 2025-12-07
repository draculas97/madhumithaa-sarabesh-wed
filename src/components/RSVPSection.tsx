import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Check, Send, Heart, Users, MessageSquare, Share2, Calendar } from 'lucide-react';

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

  const handleWhatsAppShare = () => {
    const message = `You're invited to the Betrothal Ceremony of Sarabesh & Madhumithaa! 💍\n\n📅 Sunday, Feb 22, 2026\n⏰ 6 PM to 8 PM\n📍 GRT Convention Centre, T Nagar, Chennai\n\nRSVP: ${window.location.href}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleAddToCalendar = () => {
    const event = {
      title: 'Sarabesh & Madhumithaa - Betrothal Ceremony',
      description: 'Betrothal ceremony of Sarabesh Sriram & Madhumithaa at GRT Convention Centre, T Nagar, Chennai.',
      location: 'GRT Convention Centre, T Nagar, Chennai, Tamil Nadu, India',
      startDate: '2026-02-22T18:00:00',
      endDate: '2026-02-22T20:00:00',
    };

    const formatDate = (date: string) => {
      return new Date(date).toISOString().replace(/-|:|\.\d+/g, '').slice(0, 15) + 'Z';
    };

    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${formatDate(event.startDate)}/${formatDate(event.endDate)}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}&sf=true&output=xml`;

    window.open(googleCalendarUrl, '_blank');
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
          <h2 className="font-display text-3xl lg:text-5xl text-foreground">
            {t('We would love to have your presence', 'உங்கள் வருகையை எதிர்பார்க்கிறோம்')}
          </h2>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="bg-card rounded-3xl p-8 lg:p-10 shadow-card border border-gold/20">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-body text-sm text-foreground font-medium">
                    <Heart className="w-4 h-4 text-gold" />
                    {t('Your Name', 'உங்கள் பெயர்')} *
                  </label>
                  <Input
                    type="text"
                    placeholder={t('Enter your full name', 'முழு பெயரை உள்ளிடவும்')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background/50 border-gold/20 focus:border-gold focus:ring-gold/30 rounded-xl h-12"
                  />
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-body text-sm text-foreground font-medium">
                    <MessageSquare className="w-4 h-4 text-gold" />
                    {t('Phone Number', 'தொலைபேசி எண்')}
                  </label>
                  <Input
                    type="tel"
                    placeholder={t('Your phone number', 'உங்கள் தொலைபேசி எண்')}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-background/50 border-gold/20 focus:border-gold focus:ring-gold/30 rounded-xl h-12"
                  />
                </div>

                {/* Guests Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-body text-sm text-foreground font-medium">
                    <Users className="w-4 h-4 text-gold" />
                    {t('Number of Guests', 'வருபவர்களின் எண்ணிக்கை')}
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="10"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="bg-background/50 border-gold/20 focus:border-gold focus:ring-gold/30 rounded-xl h-12"
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-body text-sm text-foreground font-medium">
                    {t('Message (Optional)', 'வாழ்த்துச் செய்தி (விரும்பினால்)')}
                  </label>
                  <Input
                    type="text"
                    placeholder={t('Your warm wishes...', 'உங்கள் வாழ்த்துக்கள்...')}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background/50 border-gold/20 focus:border-gold focus:ring-gold/30 rounded-xl h-12"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <Button
                    type="submit"
                    variant="rsvp"
                    className="w-full h-14 text-base rounded-xl"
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
                        <Send className="w-5 h-5" />
                        {t('Confirm Attendance', 'வருகையை உறுதி செய்')}
                      </span>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-12 text-base rounded-xl border-gold/30 hover:bg-gold/10"
                    onClick={handleAddToCalendar}
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    {t('Add to Calendar', 'நாட்காட்டியில் சேர்')}
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-12 text-base rounded-xl border-gold/30 hover:bg-gold/10"
                    onClick={handleWhatsAppShare}
                  >
                    <Share2 className="w-5 h-5 mr-2" />
                    {t('Share via WhatsApp', 'WhatsApp மூலம் பகிர்')}
                  </Button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3">
                  {t('Response Submitted!', 'பதில் சமர்ப்பிக்கப்பட்டது!')}
                </h3>
                <p className="font-body text-muted-foreground">
                  {t('Thank you for confirming your attendance.', 'உங்கள் வருகையை உறுதிப்படுத்தியதற்கு நன்றி.')}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
