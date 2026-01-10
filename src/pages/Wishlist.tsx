import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import { getWishlist, removeFromWishlist, addToCart } from '@/lib/auth';
import { useToast } from '@/components/ui/use-toast';

const Wishlist = () => {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
    } else {
      setUser(JSON.parse(userData));
      loadWishlist(JSON.parse(userData).id);
    }
  }, [navigate]);

  const loadWishlist = async (userId: string) => {
    try {
      const data = await getWishlist(userId);
      setItems(data);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to load wishlist', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await removeFromWishlist(id);
      setItems(items.filter(item => item.id !== id));
      toast({ title: 'Success', description: 'Removed from wishlist' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to remove item', variant: 'destructive' });
    }
  };

  const handleAddToCart = async (productId: string, itemId: string) => {
    try {
      await addToCart(user.id, productId, 1);
      await removeFromWishlist(itemId);
      setItems(items.filter(item => item.id !== itemId));
      toast({ title: 'Success', description: 'Added to cart' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to add to cart', variant: 'destructive' });
    }
  };

  if (!user || loading) return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-24 md:pt-28">
        <div className="container-custom section-padding">
          <h1 className="heading-large mb-12">Your Wishlist</h1>
          
          {items.length === 0 ? (
            <div className="text-center max-w-md mx-auto">
              <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="body-regular text-muted-foreground mb-8">
                Your wishlist is empty. Start adding items you love.
              </p>
              <Link to="/shop" className="btn-primary">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <div key={item.id} className="border border-border p-4 relative">
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="absolute top-4 right-4 p-2 hover:bg-muted"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <img src={item.product.image} alt={item.product.name} className="w-full aspect-square object-cover mb-4" />
                  <h3 className="heading-small mb-2">{item.product.name}</h3>
                  <p className="body-regular mb-4">₹{item.product.price}</p>
                  <button onClick={() => handleAddToCart(item.product.id, item.id)} className="btn-primary w-full">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default Wishlist;
