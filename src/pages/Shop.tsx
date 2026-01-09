import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import ProductCard from '@/components/ProductCard';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';

const products = [
  { id: '1', name: 'Essentials Hoodie', price: 285, image: product1, category: 'Tops', rating: 4.8, isNew: true },
  { id: '2', name: 'Oversized Tee', price: 125, image: product2, category: 'Tops', rating: 4.6 },
  { id: '3', name: 'Wide Leg Trousers', price: 345, image: product3, category: 'Bottoms', rating: 4.9 },
  { id: '4', name: 'Wool Blend Coat', price: 695, image: product4, category: 'Outerwear', rating: 5.0, isNew: true },
  { id: '5', name: 'Relaxed Blazer', price: 425, image: product1, category: 'Outerwear', rating: 4.7, originalPrice: 550 },
  { id: '6', name: 'Cotton Shorts', price: 165, image: product2, category: 'Bottoms', rating: 4.5 },
  { id: '7', name: 'Knit Sweater', price: 245, image: product3, category: 'Tops', rating: 4.8 },
  { id: '8', name: 'Leather Belt', price: 95, image: product4, category: 'Accessories', rating: 4.9 },
];

const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-24 md:pt-28">
        <div className="container-custom section-padding">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-12">
            <div>
              <span className="heading-small text-muted-foreground">Shop</span>
              <h1 className="heading-large mt-2">All Products</h1>
              <p className="body-small mt-2">{filteredProducts.length} items</p>
            </div>
            
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden btn-secondary w-fit flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>

          <div className="flex gap-12">
            {/* Desktop Filters */}
            <aside className="hidden md:block w-48 shrink-0 space-y-8">
              <div>
                <h3 className="heading-small mb-4">Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block text-sm transition-colors ${
                        selectedCategory === category 
                          ? 'text-foreground font-medium' 
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Mobile Filters Drawer */}
            {showFilters && (
              <div className="fixed inset-0 z-50 md:hidden">
                <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
                <div className="absolute bottom-0 left-0 right-0 bg-background p-6 rounded-t-2xl max-h-[70vh] overflow-auto">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="heading-medium">Filters</h3>
                    <button onClick={() => setShowFilters(false)}>
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setShowFilters(false);
                        }}
                        className={`block w-full text-left py-3 border-b border-border transition-colors ${
                          selectedCategory === category 
                            ? 'text-foreground font-medium' 
                            : 'text-muted-foreground'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Product Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <ProductCard {...product} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default Shop;
