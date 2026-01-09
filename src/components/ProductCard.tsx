import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  rating?: number;
  originalPrice?: number;
  isNew?: boolean;
}

const ProductCard = ({ 
  id, 
  name, 
  price, 
  image, 
  category, 
  rating = 4.5, 
  originalPrice,
  isNew = false 
}: ProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <Link to={`/product/${id}`} className="product-card group block relative">
      {/* Image Container */}
      <div className="product-card-image relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider px-2 py-1">
              New
            </span>
          )}
          {originalPrice && (
            <span className="bg-destructive text-destructive-foreground text-xs font-medium uppercase tracking-wider px-2 py-1">
              Sale
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleWishlist}
            className={`w-9 h-9 flex items-center justify-center bg-background/90 backdrop-blur-sm transition-colors duration-200 ${
              isWishlisted ? 'text-destructive' : 'text-foreground hover:text-destructive'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            className="w-9 h-9 flex items-center justify-center bg-background/90 backdrop-blur-sm text-foreground hover:text-muted-foreground transition-colors duration-200"
            aria-label="Quick view"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <button className="w-full h-10 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider hover:bg-primary/90 transition-colors">
            Quick Add
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-2">
        {category && (
          <span className="body-small uppercase tracking-wider">{category}</span>
        )}
        <h3 className="text-base font-medium leading-tight group-hover:text-muted-foreground transition-colors duration-200">
          {name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-foreground' : 'text-muted'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-muted-foreground ml-1">({rating})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <p className="text-base font-medium">${price.toFixed(2)}</p>
          {originalPrice && (
            <p className="text-sm text-muted-foreground line-through">${originalPrice.toFixed(2)}</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
