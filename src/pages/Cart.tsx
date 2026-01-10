import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, X, Plus, Minus } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import { getCart, removeFromCart, addToCart } from '@/lib/auth';
import { useToast } from '@/components/ui/use-toast';

const Cart = () => {
  console.log('Cart component mounted');
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    console.log('User data from localStorage:', userData);
    if (!userData) {
      navigate('/login');
    } else {
      const parsedUser = JSON.parse(userData);
      console.log('Parsed user:', parsedUser);
      setUser(parsedUser);
      loadCart(parsedUser.id);
    }
  }, [navigate]);

  const loadCart = async (userId: string) => {
    try {
      const data = await getCart(userId);
      console.log('Cart data:', data);
      console.log('Cart items:', Array.isArray(data) ? data : []);
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Cart error:', error);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await removeFromCart(id);
      setItems(items.filter(item => item.id !== id));
      toast({ title: 'Success', description: 'Removed from cart' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to remove item', variant: 'destructive' });
    }
  };

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await addToCart(user.id, productId, newQuantity);
      loadCart(user.id);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to update quantity', variant: 'destructive' });
    }
  };

  const total = Array.isArray(items) && items.length > 0 ? items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0) : 0;

  if (!user || loading) return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-24 md:pt-28">
        <div className="container-custom section-padding">
          <h1 className="heading-large mb-12">Your Cart</h1>
          
          {!Array.isArray(items) || items.length === 0 ? (
            <div className="text-center max-w-md mx-auto">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="body-regular text-muted-foreground mb-8">
                Your cart is empty. Start shopping now.
              </p>
              <Link to="/shop" className="btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="border border-border p-4 flex gap-4">
                    <img src={item.product.image} alt={item.product.name} className="w-24 h-24 object-cover" />
                    <div className="flex-1">
                      <h3 className="heading-small mb-2">{item.product.name}</h3>
                      <p className="body-regular mb-2">₹{item.product.price}</p>
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)} className="p-1 border border-border">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)} className="p-1 border border-border">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <button onClick={() => handleRemove(item.id)} className="p-2">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="border border-border p-6 h-fit">
                <h2 className="heading-medium mb-4">Order Summary</h2>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => navigate('/checkout')} className="btn-primary w-full">Checkout</button>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default Cart;
