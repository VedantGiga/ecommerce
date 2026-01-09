import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Minus, Plus, ChevronLeft, ChevronRight, Truck, RotateCcw, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';
import ProductDetailsSkeleton from '@/components/ProductDetailsSkeleton';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';

const products = {
  '1': {
    id: '1',
    name: 'Essentials Hoodie',
    price: 285,
    images: [product1, product2, product3, product4],
    category: 'Tops',
    description: 'Crafted from premium heavyweight cotton, this essential hoodie features a relaxed silhouette with dropped shoulders and a cozy kangaroo pocket. The perfect layering piece for elevated casual style.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Cream', 'Grey'],
    rating: 4.8,
    reviews: 124,
    inStock: true,
  },
  '2': {
    id: '2',
    name: 'Oversized Tee',
    price: 125,
    images: [product2, product1, product3, product4],
    category: 'Tops',
    description: 'A contemporary take on the classic tee, cut from soft organic cotton with a relaxed, oversized fit. Features subtle dropped shoulders and a longer length for effortless styling.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Sand'],
    rating: 4.6,
    reviews: 89,
    inStock: true,
  },
  '3': {
    id: '3',
    name: 'Wide Leg Trousers',
    price: 345,
    images: [product3, product1, product2, product4],
    category: 'Bottoms',
    description: 'Tailored wide-leg trousers crafted from premium wool blend fabric. Features a high-rise waist, pleated front, and flowing silhouette that drapes beautifully.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Navy', 'Camel'],
    rating: 4.9,
    reviews: 67,
    inStock: true,
  },
  '4': {
    id: '4',
    name: 'Wool Blend Coat',
    price: 695,
    images: [product4, product1, product2, product3],
    category: 'Outerwear',
    description: 'A timeless investment piece, this coat is crafted from luxurious Italian wool blend. Features a classic single-breasted design with notched lapels and a relaxed, elegant silhouette.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Camel', 'Black', 'Grey'],
    rating: 5.0,
    reviews: 45,
    inStock: true,
  },
};

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const product = products[id as keyof typeof products] || products['1'];
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [id]);

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pb-20 md:pb-0">
        <Header />
        <main className="pt-20 md:pt-24">
          <ProductDetailsSkeleton />
        </main>
        <Footer />
        <MobileNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Header />
      
      <main className="pt-20 md:pt-24 animate-fade-in">
        {/* Breadcrumb */}
        <div className="container-custom py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground animate-fade-in">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-[3/4] bg-secondary overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-secondary overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-foreground' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:py-8 space-y-6">
              <div className="space-y-2">
                <span className="body-small uppercase tracking-wider">{product.category}</span>
                <h1 className="heading-large">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-foreground' : 'text-muted'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                </div>
              </div>

              <p className="text-2xl font-medium">${product.price.toFixed(2)}</p>

              <p className="body-regular text-muted-foreground">{product.description}</p>

              {/* Color Selection */}
              <div className="space-y-3">
                <label className="heading-small">Color: {selectedColor}</label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border text-sm font-medium uppercase tracking-wider transition-colors ${
                        selectedColor === color
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="heading-small">Size</label>
                  <button className="text-sm underline text-muted-foreground hover:text-foreground transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border text-sm font-medium transition-colors ${
                        selectedSize === size
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border hover:border-foreground'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <label className="heading-small">Quantity</label>
                <div className="flex items-center border border-border w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 h-12 flex items-center justify-center font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-secondary transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <button className="btn-primary flex-1">Add to Cart</button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                    isWishlisted
                      ? 'border-destructive bg-destructive text-destructive-foreground'
                      : 'border-border hover:border-foreground'
                  }`}
                  aria-label="Add to wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="text-center space-y-2">
                  <Truck className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs font-medium uppercase tracking-wider">Free Shipping</p>
                </div>
                <div className="text-center space-y-2">
                  <RotateCcw className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs font-medium uppercase tracking-wider">Easy Returns</p>
                </div>
                <div className="text-center space-y-2">
                  <Shield className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs font-medium uppercase tracking-wider">Secure Payment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Add to Cart */}
      <div className="fixed bottom-16 left-0 right-0 p-4 bg-background border-t border-border md:hidden z-40">
        <button className="btn-primary w-full">Add to Cart — ${(product.price * quantity).toFixed(2)}</button>
      </div>

      <Footer />
      <MobileNav />
    </div>
  );
};

export default ProductDetails;
