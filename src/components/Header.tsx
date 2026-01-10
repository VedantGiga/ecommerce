import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Heart, User, LogOut } from 'lucide-react';
import CartDrawer from './CartDrawer';
import ThemeToggle from './ThemeToggle';
import { getCart } from '@/lib/auth';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      loadCartCount(parsedUser.id);
    }
  }, []);

  const loadCartCount = async (userId: string) => {
    try {
      const items = await getCart(userId);
      setCartCount(items.reduce((sum: number, item: any) => sum + item.quantity, 0));
    } catch (error) {
      console.error('Failed to load cart count');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const userLinks = user ? [
    ...(user.isAdmin ? [{ name: 'Dashboard', href: '/admin' }] : []),
    { name: 'Wishlist', href: '/wishlist' },
    { name: 'Account', href: '/account' },
  ] : [];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 -ml-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="nav-link underline-hover"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Logo */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2">
              <span className="text-xl md:text-2xl font-semibold tracking-[-0.02em] uppercase">
                Atelier
              </span>
            </Link>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <ThemeToggle />
              {user ? (
                <>
                  {user.isAdmin && (
                    <Link to="/admin" className="hidden md:inline nav-link underline-hover">
                      Dashboard
                    </Link>
                  )}
                  <Link to="/wishlist" className="hidden md:block p-2" aria-label="Wishlist">
                    <Heart className="w-5 h-5" />
                  </Link>
                  <button onClick={() => setIsCartOpen(true)} className="p-2 relative" aria-label="Cart">
                    <ShoppingBag className="w-5 h-5" />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs flex items-center justify-center rounded-full">
                        {cartCount}
                      </span>
                    )}
                  </button>
                  <Link to="/account" className="hidden md:block p-2" aria-label="Account">
                    <User className="w-5 h-5" />
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="hidden md:inline nav-link underline-hover">Sign In</Link>
                  <Link to="/register" className="hidden md:inline btn-primary px-6 h-10 text-xs">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 bg-background border-t border-border overflow-hidden transition-all duration-400 ease-smooth ${
            isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="container-custom py-6">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.href} className="nav-link py-2" onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </Link>
              ))}
              {user && (
                <>
                  {userLinks.map((link) => (
                    <Link key={link.name} to={link.href} className="nav-link py-2" onClick={() => setIsMenuOpen(false)}>
                      {link.name}
                    </Link>
                  ))}
                  <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="nav-link py-2 text-left">Logout</button>
                </>
              )}
              {!user && (
                <div className="border-t border-border pt-4 mt-2">
                  <Link to="/login" className="nav-link py-2 block" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
                  <Link to="/register" className="nav-link py-2 block" onClick={() => setIsMenuOpen(false)}>Sign Up</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;
