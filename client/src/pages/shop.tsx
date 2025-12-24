import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { MOCK_SHOPS, MOCK_PRODUCTS } from "@/lib/data";
import { Link, useRoute } from "wouter";
import { Star, Filter, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function ShopPage() {
  const [match, params] = useRoute("/shop/:id");
  const shopId = params?.id;
  const shop = MOCK_SHOPS.find(s => s.id === shopId);
  const products = MOCK_PRODUCTS.filter(p => p.shopId === shopId);
  const { addToCart } = useCart();

  if (!shop) {
    return (
      <Layout>
        <div className="flex h-[50vh] items-center justify-center">
          <h1 className="text-2xl font-bold">Shop not found</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Shop Banner */}
      <div className="relative h-[40vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-20" />
        <img 
          src={shop.image} 
          alt={shop.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 z-30 container mx-auto px-4 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-primary/20">
                    {shop.category}
                  </span>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold">{shop.rating}</span>
                  </div>
                </div>
                <h1 className="font-heading font-black text-5xl md:text-7xl mb-4">{shop.name}</h1>
                <p className="text-lg text-muted-foreground max-w-xl">{shop.description}</p>
              </div>
              <div className="flex gap-4">
                 <Button variant="outline" className="border-white/20 hover:bg-white/10">
                   <Heart className="w-4 h-4 mr-2" /> Follow Shop
                 </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters & Products */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <p className="text-muted-foreground">{products.length} Products</p>
          <Button variant="ghost" className="gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/product/${product.id}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white/5 mb-4">
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button size="icon" variant="secondary" className="rounded-full w-8 h-8">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <Button 
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart({
                            productId: product.id,
                            shopId: product.shopId,
                            name: product.name,
                            price: product.price,
                            image: product.images[0],
                            size: product.sizes[0],
                            color: product.colors[0],
                            quantity: 1
                          });
                          toast.success(`Added ${product.name} to cart`);
                        }}
                        className="w-full bg-white text-black hover:bg-primary hover:text-black font-bold text-xs h-9"
                      >
                        Quick Add
                      </Button>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="text-muted-foreground">${product.price}</p>
                  </div>
              </Link>
            </motion.div>
          ))}
          
          {/* Add more mock products just to fill the grid if needed */}
          {products.length < 4 && Array.from({ length: 4 - products.length }).map((_, i) => (
             <div key={`empty-${i}`} className="opacity-0" />
          ))}
        </div>
      </div>
    </Layout>
  );
}
