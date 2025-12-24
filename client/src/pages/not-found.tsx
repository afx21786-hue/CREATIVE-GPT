import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground p-4">
      <div className="glass-card p-12 rounded-3xl border border-white/5 text-center max-w-md w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        
        <div className="relative z-10">
          <AlertTriangle className="w-16 h-16 text-primary mx-auto mb-6" />
          <h1 className="font-heading font-black text-8xl mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">404</h1>
          <p className="text-xl font-bold mb-4">Page Not Found</p>
          <p className="text-muted-foreground mb-8">
            The page you're looking for has seemingly vanished into the void.
          </p>

          <Link href="/">
            <Button className="w-full bg-white text-black hover:bg-primary hover:text-black font-bold h-12 rounded-full">
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
