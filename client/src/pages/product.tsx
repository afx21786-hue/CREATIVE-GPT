import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { MOCK_PRODUCTS, MOCK_SHOPS } from "@/lib/data";
import { Link, useRoute, useLocation } from "wouter";
import { Star, Heart, Share2, Minus, Plus, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ProductPage() {
  const [match, params] = useRoute("/product/:id");
  const [, navigate] = useLocation();
  const productId = params?.id;
  const product = MOCK_PRODUCTS.find(p => p.id === productId);
  const shop = product ? MOCK_SHOPS.find(s => s.id === product.shopId) : null;
  const { addToCart } = useCart();
  
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);

  if (!product || !shop) {
    return (
      <Layout>
        <div className="flex h-[50vh] items-center justify-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <Link href={`/shop/${shop.id}`} className="inline-flex items-center text-sm text-muted-foreground hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to {shop.name}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-white/5 border border-white/5">
              <img 
                src={product.images[0]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {/* Mock thumbnails */}
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-white/5 cursor-pointer hover:ring-2 ring-primary transition-all">
                  <img 
                    src={product.images[0]} 
                    alt={`View ${i}`}
                    className="w-full h-full object-cover opacity-70 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-8">
              <Link href={`/shop/${shop.id}`}>
                <a className="text-primary font-bold tracking-wider text-sm uppercase mb-2 block hover:underline">
                  {shop.name}
                </a>
              </Link>
              <h1 className="font-heading font-black text-4xl md:text-5xl mb-4 leading-tight">
                {product.name}
              </h1>
              <p className="text-3xl font-light mb-6">${product.price}</p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {product.description} Designed for the modern urban explorer. High quality materials met with meticulous craftsmanship.
              </p>
            </div>

            <div className="h-px bg-white/10 w-full my-8" />

            {/* Selectors */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">Select Color</label>
                <div className="flex gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "h-12 px-6 rounded-full border text-sm font-medium transition-all",
                        selectedColor === color 
                          ? "bg-white text-black border-white" 
                          : "bg-transparent border-white/20 text-white hover:border-white/50"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-muted-foreground">Select Size</label>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "w-12 h-12 rounded-full border flex items-center justify-center text-sm font-medium transition-all",
                        selectedSize === size 
                          ? "bg-primary text-black border-primary" 
                          : "bg-transparent border-white/20 text-white hover:border-white/50"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 space-y-4">
              <div className="flex gap-4">
                <div className="flex items-center border border-white/20 rounded-full px-4 h-14">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-primary"><Minus className="w-4 h-4" /></button>
                  <span className="w-8 text-center font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-primary"><Plus className="w-4 h-4" /></button>
                </div>
                <Button 
                  onClick={() => {
                    addToCart({
                      productId: product.id,
                      shopId: product.shopId,
                      name: product.name,
                      price: product.price,
                      image: product.images[0],
                      size: selectedSize,
                      color: selectedColor,
                      quantity
                    });
                    toast.success(`Added ${quantity}x ${product.name} to cart`);
                  }}
                  className="flex-1 h-14 rounded-full text-lg font-bold bg-white text-black hover:bg-primary hover:text-black transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </Button>
                <Button size="icon" variant="outline" className="h-14 w-14 rounded-full border-white/20 hover:bg-white/10">
                  <Heart className="w-6 h-6" />
                </Button>
              </div>
              <p className="text-center text-xs text-muted-foreground mt-4">
                Free shipping on orders over $200. Secure checkout via Stripe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
