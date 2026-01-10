import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Smartphone, CheckCircle } from 'lucide-react';

const SimulatedPhonePe = () => {
  const [searchParams] = useSearchParams();
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();
  const orderId = searchParams.get('orderId');
  const merchantTransactionId = searchParams.get('merchantTransactionId');

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      navigate(`/payment-callback?orderId=${orderId}&merchantTransactionId=${merchantTransactionId}&status=success`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">PhonePe Payment</h1>
          <p className="text-sm text-gray-600 mt-2">Simulated Payment Gateway</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Order ID</span>
            <span className="font-medium">#{orderId?.slice(0, 8)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Transaction ID</span>
            <span className="font-medium text-xs">{merchantTransactionId?.slice(0, 20)}...</span>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handlePayment}
            disabled={processing}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {processing ? (
              <>Processing...</>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Simulate Successful Payment
              </>
            )}
          </button>
          
          <button
            onClick={() => navigate('/checkout')}
            disabled={processing}
            className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel Payment
          </button>
        </div>

        <p className="text-xs text-center text-gray-500">
          This is a simulated payment page for testing purposes
        </p>
      </div>
    </div>
  );
};

export default SimulatedPhonePe;
