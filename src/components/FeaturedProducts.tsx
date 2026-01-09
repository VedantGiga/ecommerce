import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';

const products = [
  {
    id: '1',
    name: 'Essentials Hoodie',
    price: 285,
    image: product1,
    category: 'Tops',
    rating: 4.8,
    isNew: true,
  },
  {
    id: '2',
    name: 'Oversized Tee',
    price: 125,
    image: product2,
    category: 'Tops',
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Wide Leg Trousers',
    price: 345,
    image: product3,
    category: 'Bottoms',
    rating: 4.9,
    originalPrice: 425,
  },
  {
    id: '4',
    name: 'Wool Blend Coat',
    price: 695,
    image: product4,
    category: 'Outerwear',
    rating: 5.0,
    isNew: true,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="space-y-4">
            <span className="heading-small text-muted-foreground">Featured</span>
            <h2 className="heading-large">New Arrivals</h2>
          </div>
          <Link to="/shop" className="btn-text underline-hover">
            View All Products
            <span className="ml-2">→</span>
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
