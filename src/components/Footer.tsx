import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Instagram, 
  ArrowRight, 
  Facebook, 
  Twitter, 
  Youtube,
  Linkedin,
  CreditCard,
  Smartphone
} from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="border-t border-border">
      {/* Newsletter Section */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="max-w-xl mx-auto text-center space-y-6">
            <span className="heading-small text-muted-foreground">Newsletter</span>
            <h3 className="heading-medium">Stay in the Loop</h3>
            <p className="body-regular text-muted-foreground">
              Be the first to know about new collections and exclusive offers.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="input-minimal flex-1"
                required
              />
              <button type="submit" className="btn-primary px-6">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-border py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-2 space-y-4">
              <span className="text-xl font-semibold tracking-[-0.02em] uppercase">
                Atelier
              </span>
              <p className="body-small max-w-xs">
                Timeless pieces for the modern wardrobe. Designed with intention, crafted with care.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border flex items-center justify-center transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border flex items-center justify-center transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border flex items-center justify-center transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border flex items-center justify-center transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-border flex items-center justify-center transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Shop Links */}
            <div className="space-y-4">
              <span className="heading-small">Shop</span>
              <nav className="flex flex-col gap-3">
                <Link to="/shop" className="body-small hover:text-foreground transition-colors">
                  All Products
                </Link>
                <Link to="/collections" className="body-small hover:text-foreground transition-colors">
                  Collections
                </Link>
                <Link to="/shop?category=new" className="body-small hover:text-foreground transition-colors">
                  New Arrivals
                </Link>
                <Link to="/shop?sale=true" className="body-small hover:text-foreground transition-colors">
                  Sale
                </Link>
                <Link to="/wishlist" className="body-small hover:text-foreground transition-colors">
                  Wishlist
                </Link>
              </nav>
            </div>

            {/* Info Links */}
            <div className="space-y-4">
              <span className="heading-small">Info</span>
              <nav className="flex flex-col gap-3">
                <Link to="/about" className="body-small hover:text-foreground transition-colors">
                  About Us
                </Link>
                <Link to="/contact" className="body-small hover:text-foreground transition-colors">
                  Contact
                </Link>
                <Link to="/shipping" className="body-small hover:text-foreground transition-colors">
                  Shipping & Returns
                </Link>
                <Link to="/faq" className="body-small hover:text-foreground transition-colors">
                  FAQ
                </Link>
                <Link to="/size-guide" className="body-small hover:text-foreground transition-colors">
                  Size Guide
                </Link>
              </nav>
            </div>

            {/* Customer Service */}
            <div className="space-y-4">
              <span className="heading-small">Customer Service</span>
              <nav className="flex flex-col gap-3">
                <Link to="/track-order" className="body-small hover:text-foreground transition-colors">
                  Track Order
                </Link>
                <Link to="/account" className="body-small hover:text-foreground transition-colors">
                  My Account
                </Link>
                <Link to="/returns" className="body-small hover:text-foreground transition-colors">
                  Returns Policy
                </Link>
                <Link to="/gift-cards" className="body-small hover:text-foreground transition-colors">
                  Gift Cards
                </Link>
                <Link to="/loyalty" className="body-small hover:text-foreground transition-colors">
                  Loyalty Program
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="border-t border-border py-8">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground uppercase tracking-wider">We Accept:</span>
              <div className="flex items-center gap-3 ml-2">
                {/* Visa */}
                <div className="h-8 px-2 bg-muted/50 border border-border flex items-center justify-center rounded-sm">
                  <span className="text-xs font-bold tracking-tight text-foreground">VISA</span>
                </div>
                {/* Mastercard */}
                <div className="h-8 px-2 bg-muted/50 border border-border flex items-center justify-center rounded-sm">
                  <span className="text-xs font-bold tracking-tight text-foreground">MC</span>
                </div>
                {/* Amex */}
                <div className="h-8 px-2 bg-muted/50 border border-border flex items-center justify-center rounded-sm">
                  <span className="text-xs font-bold tracking-tight text-foreground">AMEX</span>
                </div>
                {/* PayPal */}
                <div className="h-8 px-2 bg-muted/50 border border-border flex items-center justify-center rounded-sm">
                  <span className="text-xs font-bold tracking-tight text-foreground">PayPal</span>
                </div>
                {/* Apple Pay */}
                <div className="h-8 px-2 bg-muted/50 border border-border flex items-center justify-center rounded-sm">
                  <Smartphone className="w-3 h-3 mr-1" />
                  <span className="text-xs font-bold tracking-tight text-foreground">Pay</span>
                </div>
                {/* Google Pay */}
                <div className="h-8 px-2 bg-muted/50 border border-border flex items-center justify-center rounded-sm">
                  <span className="text-xs font-bold tracking-tight text-foreground">G Pay</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CreditCard className="w-4 h-4" />
              <span className="text-xs">Secure SSL Encrypted Payments</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-border py-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="body-small">
              © {new Date().getFullYear()} Atelier. All rights reserved.
            </p>
            <nav className="flex flex-wrap justify-center gap-6">
              <Link to="/privacy" className="body-small hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="body-small hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="body-small hover:text-foreground transition-colors">
                Cookie Policy
              </Link>
              <Link to="/accessibility" className="body-small hover:text-foreground transition-colors">
                Accessibility
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
