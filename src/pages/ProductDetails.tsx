import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import ProductDetailsSkeleton from '@/components/ProductDetailsSkeleton';
import { getProducts, addToCart, addToWishlist } from '@/lib/auth';
import { useToast } from '@/components/ui/use-toast';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const products = await getProducts();
      const found = products.find((p: any) => p.id === id);
      if (found) {
        setProduct(found);
      } else {
        navigate('/shop');
      }
    } catch (error) {
      console.error('Failed to load product');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const result = await addToCart(user.id, product.id, quantity);
      console.log('Add to cart result:', result);
      toast({ title: 'Success', description: 'Added to cart' });
      setTimeout(() => window.location.reload(), 500);
    } catch (error) {
      console.error('Add to cart error:', error);
      toast({ title: 'Error', description: 'Failed to add to cart', variant: 'destructive' });
    }
  };

  const handleAddToWishlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await addToWishlist(user.id, product.id);
      setIsWishlisted(true);
      toast({ title: 'Success', description: 'Added to wishlist' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to add to wishlist', variant: 'destructive' });
    }
  };

  if (isLoading || !product) {
    return (
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <Header />
        <main className="pt-20 md:pt-24">
          <ProductDetailsSkeleton />
        </main>
        <Footer />
        <MobileNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-20 md:pt-24 animate-fade-in">
        <div className="container-custom py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            <div className="aspect-[3/4] bg-secondary overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>

            <div className="lg:py-8 space-y-6">
              <div className="space-y-2">
                <span className="body-small uppercase tracking-wider">{product.category}</span>
                <h1 className="heading-large">{product.name}</h1>
              </div>

              <p className="text-2xl font-medium">₹{product.price}</p>
              <p className="body-regular text-muted-foreground">{product.description}</p>
              <p className="text-sm text-muted-foreground">Stock: {product.stock}</p>

              <div className="space-y-3">
                <label className="heading-small">Quantity</label>
                <div className="flex items-center border border-border w-fit">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center hover:bg-secondary transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 h-12 flex items-center justify-center font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-12 h-12 flex items-center justify-center hover:bg-secondary transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={handleAddToCart} className="btn-primary flex-1" disabled={product.stock === 0}>
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button onClick={handleAddToWishlist} className={`w-12 h-12 border flex items-center justify-center transition-colors ${isWishlisted ? 'border-destructive bg-destructive text-destructive-foreground' : 'border-border hover:border-foreground'}`}>
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center space-y-2">
                  <Truck className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs font-medium uppercase tracking-wider">Free Shipping</p>
                </div>
                <div className="text-center space-y-2">
                  <RotateCcw className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs font-medium uppercase tracking-wider">Easy Returns</p>
                </div>
                <div className="text-center space-y-2">
                  <Shield className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs font-medium uppercase tracking-wider">Secure Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-16 left-0 right-0 p-4 bg-background border-t border-border md:hidden z-40">
        <button onClick={handleAddToCart} className="btn-primary w-full" disabled={product.stock === 0}>
          {product.stock === 0 ? 'Out of Stock' : `Add to Cart — ₹${(product.price * quantity).toFixed(2)}`}
        </button>
      </div>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default ProductDetails;
