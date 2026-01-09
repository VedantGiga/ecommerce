import { X } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-foreground/30 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-background z-50 transform transition-transform duration-400 ease-smooth ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <span className="heading-small">Your Cart</span>
            <button
              onClick={onClose}
              className="p-2 -mr-2 transition-opacity duration-300 hover:opacity-50"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content */}
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              <p className="body-regular text-muted-foreground mb-6">
                Your cart is empty
              </p>
              <button onClick={onClose} className="btn-primary">
                Continue Shopping
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border">
            <div className="flex items-center justify-between mb-6">
              <span className="heading-small">Subtotal</span>
              <span className="heading-small">$0.00</span>
            </div>
            <button className="btn-primary w-full opacity-50 cursor-not-allowed">
              Checkout
            </button>
            <p className="body-small text-center mt-4">
              Shipping & taxes calculated at checkout
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
