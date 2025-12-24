import { Link, useLocation } from "wouter";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-black">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="font-heading font-black text-2xl tracking-tighter hover:text-primary transition-colors duration-300">
              DRIP<span className="text-primary">DEN</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className={cn("text-sm font-medium hover:text-primary transition-colors", location === "/" && "text-primary")}>
                Discover
              </a>
            </Link>
            <Link href="/cart">
              <a className="relative group">
                <ShoppingBag className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
              </a>
            </Link>
            <Link href="/profile">
              <a className="hover:text-primary transition-colors">
                <User className="w-5 h-5" />
              </a>
            </Link>
            <Button className="bg-white text-black hover:bg-primary hover:text-black font-bold rounded-full px-6">
              Join
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-white/10 p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
            <Link href="/">
              <a className="block py-2 text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Discover</a>
            </Link>
            <Link href="/cart">
              <a className="block py-2 text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Cart</a>
            </Link>
            <Link href="/profile">
              <a className="block py-2 text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Profile</a>
            </Link>
            <Button className="w-full bg-primary text-black font-bold">
              Join DripDen
            </Button>
          </div>
        )}
      </nav>

      <main className="pt-16 min-h-[calc(100vh-300px)]">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black py-12 mt-20">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading font-black text-xl mb-4">DRIP<span className="text-primary">DEN</span></h3>
            <p className="text-muted-foreground text-sm">
              The premier marketplace for luxury streetwear and exclusive drops.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-white/50">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Brands</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-white/50">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider text-white/50">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/5 text-center text-xs text-muted-foreground">
          © 2024 DRIPDEN. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
