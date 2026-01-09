import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';

const collections = [
  {
    id: 'essentials',
    name: 'Essentials',
    description: 'Timeless wardrobe staples',
    image: product1,
    itemCount: 24,
  },
  {
    id: 'outerwear',
    name: 'Outerwear',
    description: 'Premium coats & jackets',
    image: product4,
    itemCount: 12,
  },
  {
    id: 'spring-24',
    name: 'Spring 24',
    description: 'New season arrivals',
    image: product2,
    itemCount: 36,
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Complete your look',
    image: product3,
    itemCount: 18,
  },
];

const Collections = () => {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-24 md:pt-28">
        <div className="container-custom section-padding">
          <div className="text-center mb-12 md:mb-16">
            <span className="heading-small text-muted-foreground">Explore</span>
            <h1 className="heading-large mt-2">Collections</h1>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-8">
            {collections.map((collection, index) => (
              <Link
                key={collection.id}
                to={`/collections/${collection.id}`}
                className="group relative aspect-[4/5] overflow-hidden fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                  <span className="text-xs uppercase tracking-wider opacity-80">
                    {collection.itemCount} Items
                  </span>
                  <h2 className="heading-medium text-white mt-1">{collection.name}</h2>
                  <p className="body-small text-white/80 mt-2">{collection.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default Collections;
