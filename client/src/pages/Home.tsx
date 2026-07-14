import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import BusinessInfo from '@/components/BusinessInfo';
import HoursSection from '@/components/HoursSection';
import ApartmentsSection from '@/components/ApartmentsSection';
import GallerySection from '@/components/GallerySection';
import ServicesSection from '@/components/ServicesSection';
import LocationSection from '@/components/LocationSection';
import ReviewsSection from '@/components/ReviewsSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <BusinessInfo />
        <HoursSection />
        <ApartmentsSection />
        <GallerySection />
        <ServicesSection />
        <LocationSection />
        <ReviewsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
