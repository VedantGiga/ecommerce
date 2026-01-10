import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Loader2 } from 'lucide-react';

const UpiPayment = () => {
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'success' | 'failed'>('pending');
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, orderId } = location.state || {};

  useEffect(() => {
    if (!amount || !orderId) {
      navigate('/checkout');
    }
  }, [amount, orderId, navigate]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiId) return;

    setProcessing(true);

    // Simulate UPI payment processing
    setTimeout(() => {
      setPaymentStatus('success');
      setTimeout(() => {
        navigate('/order-success', { state: { orderId } });
      }, 2000);
    }, 3000);
  };

  if (paymentStatus === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
          <h2 className="text-2xl font-semibold">Payment Successful!</h2>
          <p className="text-muted-foreground">Redirecting to order confirmation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full border border-border rounded-lg p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-2">UPI Payment</h1>
          <p className="text-3xl font-bold text-primary">₹{amount?.toFixed(2)}</p>
        </div>

        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Enter UPI ID</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="yourname@upi"
              className="input-minimal"
              required
              disabled={processing}
            />
            <p className="text-xs text-muted-foreground mt-2">
              Supported: Google Pay, PhonePe, Paytm, etc.
            </p>
          </div>

          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center gap-2"
            disabled={processing}
          >
            {processing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing Payment...
              </>
            ) : (
              'Pay Now'
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/checkout')}
            className="btn-secondary w-full"
            disabled={processing}
          >
            Cancel
          </button>
        </form>

        {processing && (
          <div className="text-center text-sm text-muted-foreground">
            <p>Please check your UPI app to approve the payment request</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpiPayment;
