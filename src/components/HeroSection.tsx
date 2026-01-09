import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-product.jpg';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-8 fade-in">
            <div className="space-y-4">
              <span className="heading-small text-muted-foreground">
                SS25 Collection
              </span>
              <h1 className="heading-display">
                Quiet
                <br />
                Luxury
              </h1>
            </div>
            <p className="body-large max-w-md text-muted-foreground">
              Timeless pieces crafted with intention. Understated elegance for the modern wardrobe.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary">
                Shop Collection
              </Link>
              <Link to="/about" className="btn-secondary">
                Our Story
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="aspect-[3/4] bg-secondary overflow-hidden">
              <img
                src={heroImage}
                alt="SS25 Collection - Model wearing cream coat"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
