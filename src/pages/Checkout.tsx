import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getCart, createOrder, createRazorpayOrder } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

const Checkout = () => {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi');
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
    } else {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      loadCart(parsedUser.id);
    }
  }, [navigate]);

  const loadCart = async (userId: string) => {
    try {
      const data = await getCart(userId);
      if (!data || data.length === 0) {
        navigate('/cart');
      }
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      navigate('/cart');
    }
  };

  const total = Array.isArray(items) ? items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0) : 0;

  const handleCheckout = async () => {
    const shippingAddress = `${(document.querySelector('input[placeholder="Street address"]') as HTMLInputElement)?.value}, ${(document.querySelector('input[placeholder="City"]') as HTMLInputElement)?.value}, ${(document.querySelector('input[placeholder="123456"]') as HTMLInputElement)?.value}`;
    
    const orderData = {
      userId: user.id,
      items: items.map(item => ({
        productId: item.product.id,
        productName: item.product.name,
        productPrice: item.product.price,
        quantity: item.quantity,
      })),
      total,
      paymentMethod,
      shippingAddress,
    };
    
    try {
      const order = await createOrder(orderData);
      
      if (paymentMethod === 'upi') {
        const razorpayOrder = await createRazorpayOrder(order.id, total);
        
        const options = {
          key: 'rzp_test_S21MpvwqHew3oU',
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          name: 'mergvel',
          description: `Order #${order.id.slice(0, 8)}`,
          order_id: razorpayOrder.id,
          config: {
            display: {
              blocks: {
                upi: {
                  name: 'Pay using UPI',
                  instruments: [
                    { method: 'upi' }
                  ]
                }
              },
              sequence: ['block.upi'],
              preferences: {
                show_default_blocks: false
              }
            }
          },
          handler: function (response: any) {
            navigate('/order-success', { state: { orderId: order.id } });
          },
          modal: {
            ondismiss: function() {
              toast({ title: 'Payment cancelled', description: 'You cancelled the payment', variant: 'destructive' });
            }
          },
          prefill: {
            name: `${user.firstName} ${user.lastName}`,
            email: user.email,
          },
          theme: {
            color: '#000000',
          },
        };
        
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        toast({ title: 'Success', description: 'Order placed successfully!' });
        setTimeout(() => navigate('/order-success', { state: { orderId: order.id } }), 1000);
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to place order', variant: 'destructive' });
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-24 md:pt-28">
        <div className="container-custom section-padding">
          <h1 className="heading-large mb-12">Checkout</h1>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="border border-border p-6">
                <h2 className="heading-medium mb-6">Payment Method</h2>
                
                <div className="space-y-4">
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full p-4 border-2 rounded flex items-center gap-4 transition-colors ${
                      paymentMethod === 'upi' ? 'border-foreground bg-muted' : 'border-border'
                    }`}
                  >
                    <Smartphone className="w-6 h-6" />
                    <div className="text-left">
                      <p className="font-medium">UPI Payment</p>
                      <p className="text-sm text-muted-foreground">Google Pay, PhonePe, Paytm</p>
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full p-4 border-2 rounded flex items-center gap-4 transition-colors ${
                      paymentMethod === 'cod' ? 'border-foreground bg-muted' : 'border-border'
                    }`}
                  >
                    <CreditCard className="w-6 h-6" />
                    <div className="text-left">
                      <p className="font-medium">Cash on Delivery</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive</p>
                    </div>
                  </button>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mt-6">
                    <p className="text-sm text-muted-foreground">
                      You will be redirected to Razorpay payment gateway
                    </p>
                  </div>
                )}
              </div>

              <div className="border border-border p-6">
                <h2 className="heading-medium mb-6">Shipping Address</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input type="text" defaultValue={`${user.firstName} ${user.lastName}`} className="input-minimal" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <input type="text" placeholder="Street address" className="input-minimal" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">City</label>
                      <input type="text" placeholder="City" className="input-minimal" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Postal Code</label>
                      <input type="text" placeholder="123456" className="input-minimal" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-border p-6 h-fit">
              <h2 className="heading-medium mb-4">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      <p className="text-sm">₹{item.product.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 mb-6 pt-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t border-border">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
              <button onClick={handleCheckout} className="btn-primary w-full">
                Place Order
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
