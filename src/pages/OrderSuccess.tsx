import { useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { CheckCircle, Package } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderId } = location.state || {};

  useEffect(() => {
    if (!orderId) {
      navigate('/');
    }
  }, [orderId, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 md:pt-28 pb-20">
        <div className="container-custom section-padding">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <CheckCircle className="w-20 h-20 text-green-600 mx-auto" />
            
            <div className="space-y-4">
              <h1 className="heading-large">Order Placed Successfully!</h1>
              <p className="body-regular text-muted-foreground">
                Thank you for your purchase. Your order has been confirmed.
              </p>
            </div>

            <div className="border border-border rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Package className="w-5 h-5" />
                <span className="text-sm">Order ID: #{orderId?.slice(0, 8)}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                You will receive an email confirmation shortly with your order details.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/account" className="btn-primary">
                View Order Details
              </Link>
              <Link to="/shop" className="btn-secondary">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
