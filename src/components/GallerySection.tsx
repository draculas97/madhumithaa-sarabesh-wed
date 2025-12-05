import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, X } from 'lucide-react';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import gallery4 from '@/assets/gallery-4.jpg';

const galleryImages = [
  { src: gallery1, captionEn: 'Ring Ceremony', captionTa: 'மோதிர விழா' },
  { src: gallery2, captionEn: 'The Bride', captionTa: 'மணப்பெண்' },
  { src: gallery3, captionEn: 'The Groom', captionTa: 'மணமகன்' },
  { src: gallery4, captionEn: 'Traditional Decor', captionTa: 'பாரம்பரிய அலங்காரம்' },
];

export const GallerySection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 lg:py-32 bg-gradient-cream">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
            {t('Photo Gallery', 'புகைப்படத் தொகுப்பு')}
          </span>
          <h2 className="font-display text-3xl lg:text-5xl text-foreground mt-3">
            {t('Gallery', 'புகைப்படங்கள்')}
          </h2>
          <h3 className="font-tamil text-xl lg:text-2xl text-gold mt-2">
            புகப்புமகள்கள்
          </h3>
          <div className="section-divider max-w-[200px] mx-auto mt-6" />
        </motion.div>

        {/* Temple Arch Gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="cursor-pointer group"
              onClick={() => setSelectedImage(index)}
            >
              {/* Temple Arch Frame */}
              <div className="temple-arch">
                <div className="temple-arch-inner">
                  <div className="relative overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.captionEn}
                      className="w-full h-[200px] sm:h-[250px] lg:h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors flex items-center justify-center">
                      <Heart className="w-8 h-8 text-cream opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-center mt-3 font-body text-sm text-muted-foreground">
                {t(image.captionEn, image.captionTa)}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-10 font-body text-sm text-muted-foreground italic"
        >
          {t(
            'Tap any photo to view in full!',
            'முழுமையாகப் பார்க்க எந்தப் புகைப்படத்தையும் தட்டவும்!'
          )}
        </motion.p>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-cream p-2 hover:bg-cream/10 rounded-full transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={galleryImages[selectedImage].src}
            alt={galleryImages[selectedImage].captionEn}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />
        </motion.div>
      )}
    </section>
  );
};
