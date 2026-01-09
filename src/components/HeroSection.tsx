import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: 'url(/hannah-morgan-ycVFts5Ma4s-unsplash.jpg)' }}>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container-custom w-full relative z-10">
        <div className="flex items-center justify-center">
          {/* Text Content */}
          <div className="space-y-8 fade-in text-center max-w-3xl">
            <div className="space-y-4">
              <span className="heading-small text-white">
                SS25 Collection
              </span>
              <h1 className="heading-display text-white">
                Quiet
                <br />
                MODERN
              </h1>
            </div>
            <p className="body-large mx-auto max-w-md text-white/90">
              Timeless pieces crafted with intention. Understated elegance for the modern wardrobe.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/shop" className="btn-primary">
                Shop Collection
              </Link>
              <Link to="/about" className="btn-secondary">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
