import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Trash2, ArrowRight } from "lucide-react";
import { MOCK_PRODUCTS } from "@/lib/data";

export default function CartPage() {
  // Mock cart data
  const cartItems = [
    { product: MOCK_PRODUCTS[0], quantity: 1, size: "L", color: "Black" },
    { product: MOCK_PRODUCTS[2], quantity: 2, size: "M", color: "White" }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-heading font-black text-4xl mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <div key={index} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{item.product.name}</h3>
                      <p className="text-sm text-muted-foreground">Size: {item.size} | Color: {item.color}</p>
                    </div>
                    <p className="font-bold text-lg">${item.product.price}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-muted-foreground">Qty: {item.quantity}</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500 hover:bg-red-500/10">
                      <Trash2 className="w-4 h-4 mr-2" /> Remove
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/5 sticky top-24">
              <h2 className="font-bold text-xl mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full h-14 rounded-full text-lg font-bold bg-primary text-black hover:bg-white hover:text-black transition-colors mb-4">
                Checkout
              </Button>
              
              <div className="text-center">
                <Link href="/">
                  <a className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors">
                    Continue Shopping <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
