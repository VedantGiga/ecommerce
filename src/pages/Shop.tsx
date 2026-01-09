import { useState, useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/auth';

const Shop = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [categories, setCategories] = useState<string[]>(['All']);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
      const cats = ['All', ...new Set(data.map((p: any) => p.category))];
      setCategories(cats);
    } catch (error) {
      console.error('Failed to load products');
    }
  };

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
              {products.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No products available</p>
                </div>
              ) : (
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
              )}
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
