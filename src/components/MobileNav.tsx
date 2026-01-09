import { Link, useLocation } from 'react-router-dom';
import { Home, Heart, Grid3X3, ShoppingBag, User } from 'lucide-react';

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Heart, label: 'Wishlist', path: '/wishlist' },
    { icon: Grid3X3, label: 'Collection', path: '/collections', isCenter: true },
    { icon: ShoppingBag, label: 'Cart', path: '/cart' },
    { icon: User, label: 'Account', path: '/account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border md:hidden z-50">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.isCenter) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center -mt-6"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                  isActive ? 'bg-foreground text-background' : 'bg-primary text-primary-foreground'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-[10px] font-medium uppercase tracking-wider mt-1 ${
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center gap-1 py-2 px-3"
            >
              <Icon className={`w-5 h-5 transition-colors ${
                isActive ? 'text-foreground' : 'text-muted-foreground'
              }`} />
              <span className={`text-[10px] font-medium uppercase tracking-wider ${
                isActive ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
