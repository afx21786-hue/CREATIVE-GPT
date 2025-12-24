import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { MOCK_PRODUCTS } from "@/lib/data";
import { Settings, Package, Heart, LogOut } from "lucide-react";

export default function ProfilePage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center font-bold text-black text-xl">
                  JD
                </div>
                <div>
                  <h3 className="font-bold">John Doe</h3>
                  <p className="text-xs text-muted-foreground">Member since 2024</p>
                </div>
              </div>
              
              <nav className="space-y-2">
                <Button variant="ghost" className="w-full justify-start bg-white/10 text-white font-medium">
                  <Package className="w-4 h-4 mr-2" /> Orders
                </Button>
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5">
                  <Heart className="w-4 h-4 mr-2" /> Wishlist
                </Button>
                <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-white hover:bg-white/5">
                  <Settings className="w-4 h-4 mr-2" /> Settings
                </Button>
                <div className="h-px bg-white/10 my-2" />
                <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-500/10">
                  <LogOut className="w-4 h-4 mr-2" /> Log Out
                </Button>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1">
            <h1 className="font-heading font-bold text-3xl mb-6">Order History</h1>

            <div className="space-y-4">
              {/* Mock Order */}
              <div className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
                <div className="p-4 bg-white/5 border-b border-white/5 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Order #88392</p>
                    <p className="text-sm font-bold">Placed on Dec 20, 2024</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-primary">Delivered</p>
                    <Button variant="link" className="text-xs h-auto p-0 text-muted-foreground">View Details</Button>
                  </div>
                </div>
                <div className="p-4 flex gap-4">
                  <div className="w-16 h-16 rounded bg-white/5">
                     <img src={MOCK_PRODUCTS[0].images[0]} className="w-full h-full object-cover rounded opacity-80" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{MOCK_PRODUCTS[0].name}</h4>
                    <p className="text-xs text-muted-foreground">Size: L | Color: Black</p>
                  </div>
                  <div className="font-bold text-sm">
                    $120.00
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
