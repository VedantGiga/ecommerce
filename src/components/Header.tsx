import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Heart } from 'lucide-react';
import CartDrawer from './CartDrawer';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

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
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link
                to="/wishlist"
                className="hidden md:flex items-center gap-2 p-2 group"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 p-2 -mr-2 group"
                aria-label="Open cart"
              >
                <span className="hidden md:inline nav-link">Cart (0)</span>
                <ShoppingBag className="w-5 h-5 md:hidden transition-transform duration-300 group-hover:scale-110" />
              </button>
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
                <Link
                  key={link.name}
                  to={link.href}
                  className="nav-link py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;
