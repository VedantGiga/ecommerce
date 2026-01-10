import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';
import { checkPhonePeStatus } from '@/lib/auth';

const PaymentCallback = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading');
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    const checkPayment = async () => {
      try {
        const merchantTransactionId = searchParams.get('merchantTransactionId');
        if (merchantTransactionId) {
          const response = await checkPhonePeStatus(merchantTransactionId);
          if (response.code === 'PAYMENT_SUCCESS') {
            setStatus('success');
            setTimeout(() => navigate('/order-success', { state: { orderId } }), 2000);
          } else {
            setStatus('failed');
          }
        } else {
          setStatus('failed');
        }
      } catch (error) {
        setStatus('failed');
      }
    };

    checkPayment();
  }, [searchParams, orderId, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        {status === 'loading' && (
          <>
            <Loader2 className="w-16 h-16 animate-spin mx-auto text-primary" />
            <h2 className="text-2xl font-semibold">Verifying Payment...</h2>
            <p className="text-muted-foreground">Please wait</p>
          </>
        )}
        {status === 'success' && (
          <>
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
            <h2 className="text-2xl font-semibold">Payment Successful!</h2>
            <p className="text-muted-foreground">Redirecting...</p>
          </>
        )}
        {status === 'failed' && (
          <>
            <XCircle className="w-16 h-16 text-red-600 mx-auto" />
            <h2 className="text-2xl font-semibold">Payment Failed</h2>
            <button onClick={() => navigate('/checkout')} className="btn-primary mt-4">
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentCallback;
