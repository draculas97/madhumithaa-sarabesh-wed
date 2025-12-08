import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { CountdownTimer } from './CountdownTimer';
import { Calendar, Share2 } from 'lucide-react';
import heroImage from '@/assets/hero-couple.jpg';
export const HeroSection = () => {
  const {
    t
  } = useLanguage();
  const scrollToRSVP = () => {
    const element = document.getElementById('rsvp');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  const handleAddToCalendar = () => {
    const event = {
      title: 'Sarabesh & Madhumithaa - Betrothal Ceremony',
      description: 'Betrothal ceremony of Sarabesh Sriram & Madhumithaa at GRT Convention Centre, T Nagar, Chennai.',
      location: 'GRT Convention Centre, T Nagar, Chennai, Tamil Nadu, India',
      startDate: '2026-02-22T18:00:00',
      endDate: '2026-02-22T20:00:00'
    };
    const formatDate = (date: string) => {
      return new Date(date).toISOString().replace(/-|:|\.\d+/g, '').slice(0, 15) + 'Z';
    };
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${formatDate(event.startDate)}/${formatDate(event.endDate)}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}&sf=true&output=xml`;
    window.open(googleCalendarUrl, '_blank');
  };
  const handleWhatsAppShare = () => {
    const message = `You're invited to the Betrothal Ceremony of Sarabesh & Madhumithaa! 💍\n\n📅 Sunday, Feb 22, 2026\n⏰ 6 PM to 8 PM\n📍 GRT Convention Centre, T Nagar, Chennai\n\nRSVP: ${window.location.href}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Silhouette Effect */}
      <div className="absolute inset-0">
        <img alt="Sarabesh & Madhumithaa" className="w-full h-full object-cover" style={{
        filter: 'contrast(1.1)'
      }} src="/lovable-uploads/0f2273f0-5333-42ef-b86a-2fc7bc4231f0.jpg" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />
      </div>

      {/* Blessing Text - Top */}
      <div className="absolute top-20 lg:top-24 left-0 right-0 z-10 text-center">
        <span className="font-body text-xs tracking-widest text-secondary lg:text-xs">
          {t('Nallur Ashtabuja Mahakali Thunai', 'நல்லூர் அஷ்டபுஜ மகா காளி துணை')}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }} className="mb-4">
          <span className="text-gold-light font-body text-xl lg:text-2xl tracking-widest uppercase">
            {t('Betrothal of', 'நிச்சயதார்த்தம்')}
          </span>
        </motion.div>

        <motion.h1 initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }} className="font-display text-4xl sm:text-5xl lg:text-7xl xl:text-8xl text-cream mb-4 tracking-wide">
          {t('SARABESH & MADHUMITHAA', 'சரபேஷ் & மதுமிதா')}
        </motion.h1>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.6
      }} className="text-cream/80 font-body text-sm lg:text-base mb-8 space-y-1">
          <p>{t('Sunday, Feb 22, 2026', 'ஞாயிற்றுக்கிழமை, பிப்ரவரி 22, 2026')}</p>
          <p>{t('6 PM to 8 PM', 'மாலை 6 மணி முதல் 8 மணி வரை')}</p>
          <p>{t('GRT Convention, T Nagar, Chennai', 'GRT Convention, T Nagar, சென்னை')}</p>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.8
      }} className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="hero" size="xl" onClick={scrollToRSVP}>
            {t('RSVP', 'வருகையை உறுதி செய்க')}
          </Button>
          <Button variant="outline" size="lg" onClick={handleAddToCalendar} className="bg-transparent border-cream/40 text-cream hover:bg-cream/10 hover:border-cream">
            <Calendar className="w-4 h-4 mr-2" />
            {t('Add to Calendar', 'நாட்காட்டியில் சேர்')}
          </Button>
          <Button variant="outline" size="lg" onClick={handleWhatsAppShare} className="bg-transparent border-cream/40 text-cream hover:bg-cream/10 hover:border-cream">
            <Share2 className="w-4 h-4 mr-2" />
            {t('Share', 'பகிர்')}
          </Button>
        </motion.div>

        {/* Countdown */}
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 1
      }} className="mt-12 lg:mt-16">
          <CountdownTimer targetDate="2026-02-22T18:00:00" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      delay: 2
    }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{
        y: [0, 10, 0]
      }} transition={{
        duration: 1.5,
        repeat: Infinity
      }} className="w-6 h-10 border-2 border-cream/40 rounded-full flex justify-center">
          <motion.div animate={{
          y: [0, 12, 0]
        }} transition={{
          duration: 1.5,
          repeat: Infinity
        }} className="w-1.5 h-3 bg-cream/60 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>;
};