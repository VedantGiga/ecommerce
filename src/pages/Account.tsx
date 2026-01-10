import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Settings, LogOut, Package, ChevronRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import { getUserOrders } from '@/lib/auth';
import { useToast } from '@/components/ui/use-toast';

const Account = () => {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'settings'>('profile');
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '' });
  const [orders, setOrders] = useState<any[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
    } else {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setFormData({ firstName: parsedUser.firstName, lastName: parsedUser.lastName, email: parsedUser.email });
      loadOrders(parsedUser.id);
    }
  }, [navigate]);

  const loadOrders = async (userId: string) => {
    try {
      const data = await getUserOrders(userId);
      setOrders(data);
    } catch (error) {
      console.error('Failed to load orders');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast({ title: 'Success', description: 'Logged out successfully' });
    navigate('/login');
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser = { ...user, ...formData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    toast({ title: 'Success', description: 'Profile updated successfully' });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-24 md:pt-28">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto">
            <h1 className="heading-large mb-12">My Account</h1>
            
            <div className="flex gap-4 mb-8 border-b border-border">
              <button
                onClick={() => setActiveTab('profile')}
                className={`pb-4 px-2 border-b-2 transition-colors ${activeTab === 'profile' ? 'border-foreground' : 'border-transparent text-muted-foreground'}`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`pb-4 px-2 border-b-2 transition-colors ${activeTab === 'orders' ? 'border-foreground' : 'border-transparent text-muted-foreground'}`}
              >
                Orders
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`pb-4 px-2 border-b-2 transition-colors ${activeTab === 'settings' ? 'border-foreground' : 'border-transparent text-muted-foreground'}`}
              >
                Settings
              </button>
            </div>

            {activeTab === 'profile' && (
              <div className="border border-border p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                    <User className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="heading-medium">{user.firstName} {user.lastName}</h2>
                    <p className="body-small">{user.email}</p>
                  </div>
                </div>
                
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="heading-small block mb-2">First Name</label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="input-minimal"
                      />
                    </div>
                    <div>
                      <label className="heading-small block mb-2">Last Name</label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="input-minimal"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="heading-small block mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-minimal"
                    />
                  </div>
                  <button type="submit" className="btn-primary">Update Profile</button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                {orders.length === 0 ? (
                  <div className="text-center border border-border p-12">
                    <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-6">No orders yet</p>
                    <Link to="/shop" className="btn-primary">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <Link
                        key={order.id}
                        to={`/orders/${order.id}`}
                        className="block border border-border p-6 hover:border-foreground transition-colors"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-medium mb-1">Order #{order.id.slice(0, 8)}</p>
                            <p className="text-sm text-muted-foreground">
                              Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-sm px-3 py-1 rounded-full ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                              order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                              order.status === 'Cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                              'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                            }`}>{order.status}</span>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 mb-4">
                          {order.items.slice(0, 3).map((item: any, idx: number) => (
                            <div key={idx} className="text-sm text-muted-foreground">
                              {item.productName} x {item.quantity}
                            </div>
                          ))}
                          {order.items.length > 3 && (
                            <span className="text-sm text-muted-foreground">
                              +{order.items.length - 3} more
                            </span>
                          )}
                        </div>
                        
                        <div className="flex justify-between items-center pt-4 border-t border-border">
                          <span className="text-sm text-muted-foreground">
                            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                          </span>
                          <span className="font-medium">Total: ₹{order.total.toFixed(2)}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-8">
                <div className="border border-border p-8">
                  <h3 className="heading-medium mb-4">Account Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="heading-small block mb-2">Change Password</label>
                      <input type="password" placeholder="New password" className="input-minimal mb-2" />
                      <input type="password" placeholder="Confirm password" className="input-minimal" />
                      <button className="btn-secondary mt-4">Update Password</button>
                    </div>
                  </div>
                </div>

                <div className="border border-border p-8">
                  <h3 className="heading-medium mb-4 text-red-600">Danger Zone</h3>
                  <button onClick={handleLogout} className="btn-secondary flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default Account;
