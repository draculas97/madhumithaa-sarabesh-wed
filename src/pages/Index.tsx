import { LanguageProvider } from '@/contexts/LanguageContext';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { StorySection } from '@/components/StorySection';
import { RitualsSection } from '@/components/RitualsSection';
import { SignificanceSection } from '@/components/SignificanceSection';
import { VenueSection } from '@/components/VenueSection';
import { RSVPSection } from '@/components/RSVPSection';
import { Footer } from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    <LanguageProvider>
      <Helmet>
        <title>Sarabesh & Madhumithaa | Betrothal Ceremony | Feb 22, 2026</title>
        <meta name="description" content="Join the Brahmin betrothal ceremony of Sarabesh Sriram & Madhumithaa at GRT Convention Centre, T Nagar, Chennai on February 22, 2026. Traditional Tamil rituals, blessings, and celebrations." />
        <meta name="keywords" content="Brahmin betrothal, Tamil engagement, Nichayathartham, Sarabesh Sriram, Madhumithaa, Chennai event, GRT Convention Centre" />
        <meta property="og:title" content="Sarabesh & Madhumithaa | Betrothal Ceremony" />
        <meta property="og:description" content="Join us for our betrothal ceremony on February 22, 2026 at GRT Convention Centre, Chennai." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/" />
      </Helmet>
      
      <main className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <StorySection />
        <RitualsSection />
        <SignificanceSection />
        <VenueSection />
        <RSVPSection />
        <Footer />
      </main>
    </LanguageProvider>
  );
};

export default Index;
