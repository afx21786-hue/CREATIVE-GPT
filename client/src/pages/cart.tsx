import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Trash2, ArrowRight, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const shipping = items.length > 0 ? 0 : 0;
  const subtotal = total;

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h1 className="font-heading font-black text-4xl mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">Start adding items to your drip collection.</p>
          <Link href="/" className="inline-block">
            <Button className="bg-white text-black hover:bg-primary hover:text-black font-bold rounded-full px-8">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-heading font-black text-4xl mb-8">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.productId} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.size && `Size: ${item.size}`}{item.size && item.color && " | "}{item.color && `Color: ${item.color}`}
                      </p>
                    </div>
                    <p className="font-bold text-lg">${item.price}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-2 border border-white/10 rounded-full px-3">
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="p-1 hover:text-primary"><Minus className="w-3 h-3" /></button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="p-1 hover:text-primary"><Plus className="w-3 h-3" /></button>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.productId)} className="text-muted-foreground hover:text-red-500 hover:bg-red-500/10">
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
                  <span>${(subtotal + shipping).toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full h-14 rounded-full text-lg font-bold bg-primary text-black hover:bg-white hover:text-black transition-colors mb-4">
                Checkout
              </Button>
              
              <div className="text-center">
                <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors">
                  Continue Shopping <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
