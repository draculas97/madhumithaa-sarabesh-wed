import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const { t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { value: timeLeft.days, labelEn: 'Days', labelTa: 'நாட்கள்' },
    { value: timeLeft.hours, labelEn: 'Hours', labelTa: 'மணிகள்' },
    { value: timeLeft.minutes, labelEn: 'Minutes', labelTa: 'நிமிடங்கள்' },
    { value: timeLeft.seconds, labelEn: 'Seconds', labelTa: 'நொடிகள்' },
  ];

  return (
    <div className="flex justify-center gap-4 sm:gap-6 lg:gap-8">
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.labelEn}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className="text-center"
        >
          <div className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-lg px-3 py-3 sm:px-5 sm:py-4 lg:px-6 lg:py-5 min-w-[60px] sm:min-w-[80px]">
            <motion.span
              key={unit.value}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="font-display text-2xl sm:text-3xl lg:text-4xl text-cream font-semibold block"
            >
              {String(unit.value).padStart(2, '0')}
            </motion.span>
          </div>
          <span className="text-cream/60 text-xs sm:text-sm font-body mt-2 block">
            {t(unit.labelEn, unit.labelTa)}
          </span>
        </motion.div>
      ))}
    </div>
  );
};
