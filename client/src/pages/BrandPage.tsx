import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { brands } from "@/data/mockData";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Pill, Syringe, Activity, Package, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import patternImage from "@assets/generated_images/subtle_abstract_scientific_background_pattern.png";
import capsuleImage from "@assets/stock_images/capsule_medicine_clo_2ab3b39f.jpg";
import NotFound from "./not-found";

export default function BrandPage() {
  const [match, params] = useRoute("/brands/:id");
  const brand = brands.find((b) => b.id === params?.id);

  if (!match || !brand) {
    return <NotFound />;
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Tablet": return <Pill className="w-4 h-4" />;
      case "Injection": return <Syringe className="w-4 h-4" />;
      case "Syrup": return <Package className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />

      {/* Brand Header */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-white">
          <div className={cn("absolute inset-0 opacity-[0.08] bg-gradient-to-br", brand.color)} />
          <img src={patternImage} className="absolute inset-0 w-full h-full object-cover opacity-[0.02]" alt="" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors mb-8 text-sm font-medium">
            <ArrowLeft size={16} /> Back to Brands
          </Link>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-8 items-start md:items-center"
          >
            <div className={cn("w-24 h-24 rounded-2xl flex items-center justify-center text-white shadow-xl bg-gradient-to-br", brand.color)}>
               <Activity size={48} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2 tracking-tight">{brand.name}</h1>
              <p className="text-xl text-slate-600 max-w-2xl">{brand.tagline}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
             <div className="sticky top-28 space-y-8">
               <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                 <h3 className="font-bold text-slate-900 mb-4">About {brand.name}</h3>
                 <p className="text-slate-500 leading-relaxed text-sm">
                   {brand.description}
                   <br/><br/>
                   Manufactured in our state-of-the-art sterile facilities adhering to global GMP standards.
                 </p>
               </div>
               
               <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl text-white shadow-lg">
                 <h3 className="font-bold mb-2">Need Clinical Data?</h3>
                 <p className="text-slate-300 text-sm mb-4">Access detailed prescribing information and study results.</p>
                 <button className="w-full py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm font-medium transition-colors">
                   Request Access
                 </button>
               </div>
             </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Product Portfolio</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {brand.products.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="h-full hover:border-primary/30 group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-slate-100 rounded-lg text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        {getCategoryIcon(product.category)}
                      </div>
                      <span className="text-xs font-semibold px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                        {product.strength}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{product.name}</h3>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">{product.category}</p>
                    <p className="text-sm text-slate-500 mb-4">{product.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div>
                        <span className="text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>₹{product.price}</span>
                        <span className="text-xs text-slate-400 ml-2">{product.packSize}</span>
                      </div>
                      <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors" data-testid={`button-add-${product.id}`}>
                        Add to Cart
                      </button>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
