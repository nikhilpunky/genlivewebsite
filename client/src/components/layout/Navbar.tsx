import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logoImage from "@assets/Untitled_design_(4)_1767010287990.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled
          ? "bg-white/80 backdrop-blur-md border-slate-200/50 py-3 shadow-sm"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer relative">
          {/* Animated background glow */}
          <div className="absolute -inset-2 bg-gradient-to-r from-[hsl(232,67%,30%)]/20 via-[hsl(268,100%,58%)]/20 to-[hsl(339,100%,62%)]/20 rounded-xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-500" />
          
          {/* Logo container */}
          <div className="relative">
            <img 
              src={logoImage} 
              alt="Genvica Pharmaceuticals" 
              className="h-16 md:h-20 w-auto object-contain group-hover:scale-110 transition-transform duration-300 ease-out drop-shadow-lg group-hover:drop-shadow-2xl"
            />
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded" />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full" data-testid="link-products">
            Products
          </Link>
          {["About", "Innovation", "Sustainability", "Careers"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-slate-600 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-all hover:after:w-full"
            >
              {item}
            </a>
          ))}
          <Link href="/products" className="px-5 py-2.5 rounded-full bg-primary text-white text-sm font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300" data-testid="button-our-brands">
            Our Brands
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 md:hidden shadow-xl animate-in slide-in-from-top-5">
           <div className="flex flex-col gap-4">
            <Link href="/products" className="text-base font-medium text-slate-600 py-2 border-b border-slate-50" data-testid="mobile-link-products">
              Products
            </Link>
            {["About", "Innovation", "Sustainability", "Careers"].map((item) => (
              <a key={item} href="#" className="text-base font-medium text-slate-600 py-2 border-b border-slate-50">
                {item}
              </a>
            ))}
             <Link href="/products" className="text-primary font-semibold py-2" data-testid="mobile-link-brands">
               Our Brands
             </Link>
           </div>
        </div>
      )}
    </nav>
  );
}
