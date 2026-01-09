import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus } from 'lucide-react';
import { getCart, removeFromCart, addToCart } from '@/lib/auth';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const [items, setItems] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      if (isOpen) loadCart(parsedUser.id);
    }
  }, [isOpen]);

  const loadCart = async (userId: string) => {
    try {
      const data = await getCart(userId);
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      setItems([]);
    }
  };

  const handleRemove = async (id: string) => {
    await removeFromCart(id);
    if (user) loadCart(user.id);
  };

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1 || !user) return;
    await addToCart(user.id, productId, newQuantity);
    loadCart(user.id);
  };

  const total = Array.isArray(items) ? items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0) : 0;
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
          <div className="flex-1 overflow-auto p-6">
            {!items || items.length === 0 ? (
              <div className="text-center">
                <p className="body-regular text-muted-foreground mb-6">Your cart is empty</p>
                <button onClick={onClose} className="btn-primary">Continue Shopping</button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-4 border-b border-border">
                    <img src={item.product.image} alt={item.product.name} className="w-20 h-20 object-cover" />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm mb-1">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">₹{item.product.price}</p>
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)} className="p-1 border border-border">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)} className="p-1 border border-border">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button onClick={() => handleRemove(item.id)} className="p-2">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border space-y-3">
            <div className="flex items-center justify-between mb-4">
              <span className="heading-small">Subtotal</span>
              <span className="heading-small">₹{total.toFixed(2)}</span>
            </div>
            <Link to="/checkout" onClick={onClose} className="btn-primary w-full flex items-center justify-center mb-2">
              Checkout
            </Link>
            <Link to="/cart" onClick={onClose} className="btn-secondary w-full flex items-center justify-center">
              View Cart
            </Link>
            <p className="body-small text-center mt-2">Shipping & taxes calculated at checkout</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
