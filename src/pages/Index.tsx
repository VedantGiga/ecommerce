import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import CollectionBanner from '@/components/CollectionBanner';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

const Index = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <CollectionBanner />
      </main>
      <Footer />
      <MobileNav />
    </div>
  );
};

export default Index;
