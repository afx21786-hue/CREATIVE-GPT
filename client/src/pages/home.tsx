import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { MOCK_SHOPS } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/neon_streetwear_fashion_hero_background.png";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={heroImage} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 text-center max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-heading font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter mb-6 text-white leading-[0.9]">
              DISCOVER <br/> THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-primary neon-text-green">DRIP.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
              Explore exclusive fashion shops curated for the new generation. 
              The premier marketplace for luxury streetwear.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-white text-black hover:bg-primary hover:text-black rounded-full px-8 h-14 text-lg font-bold min-w-[200px] transition-all hover:scale-105">
                Explore Shops
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 h-14 text-lg font-medium min-w-[200px] backdrop-blur-sm">
                Join DripDen
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Shops Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-heading font-bold text-4xl mb-2">Featured Shops</h2>
            <p className="text-muted-foreground">Curated brands making waves right now.</p>
          </div>
          <Button variant="link" className="text-white hover:text-primary hidden md:flex gap-2">
            View All <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_SHOPS.map((shop, index) => (
            <motion.div
              key={shop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/shop/${shop.id}`}>
                <a className="group block h-full">
                  <div className="glass-card rounded-3xl overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:-translate-y-2">
                    {/* Image with Logo Overlay */}
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                      <img 
                        src={shop.image} 
                        alt={shop.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {/* Logo */}
                      <div className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full border-2 border-white/30 overflow-hidden bg-black/60 backdrop-blur-sm group-hover:scale-110 group-hover:border-primary transition-all duration-300 shadow-lg">
                        <img 
                          src={shop.logo} 
                          alt={`${shop.name} logo`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 border border-white/10">
                        <Star className="w-3 h-3 text-primary fill-primary" />
                        <span className="text-xs font-bold">{shop.rating}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-heading font-bold text-xl group-hover:text-primary transition-colors">{shop.name}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-2">
                        {shop.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {shop.tags.map(tag => (
                          <span key={tag} className="text-[10px] uppercase tracking-wider border border-white/10 px-2 py-1 rounded-full text-white/60">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <Button className="w-full bg-white/5 hover:bg-primary hover:text-black border border-white/10 text-white font-semibold transition-all group-hover:neon-border-green">
                        Enter Shop
                      </Button>
                    </div>
                  </div>
                </a>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full border-white/20">View All Shops</Button>
        </div>
      </section>

      {/* Categories / Ticker Section */}
      <section className="py-12 border-y border-white/5 bg-white/2 overflow-hidden">
        <div className="flex gap-12 animate-scroll whitespace-nowrap min-w-full justify-center text-4xl font-heading font-black text-white/10">
          <span>STREETWEAR</span>
          <span>•</span>
          <span>LUXURY</span>
          <span>•</span>
          <span>AVANT-GARDE</span>
          <span>•</span>
          <span>VINTAGE</span>
          <span>•</span>
          <span>TECHWEAR</span>
          <span>•</span>
          <span>SNEAKERS</span>
          <span>•</span>
          <span>ACCESSORIES</span>
        </div>
      </section>
    </Layout>
  );
}
