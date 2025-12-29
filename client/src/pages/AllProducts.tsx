import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { brands } from "@/data/mockData";
import { motion } from "framer-motion";
import { Search, Pill, Syringe, Package, Activity, Filter } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function AllProducts() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const allProducts = brands.flatMap(brand => 
    brand.products.map(product => ({
      ...product,
      brandId: brand.id,
      brandName: brand.name,
      brandColor: brand.color
    }))
  );
  
  const categories = ["Tablet", "Injection", "Syrup"];
  
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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

      <div className="pt-28 pb-16 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4" data-testid="text-page-title">All Products</h1>
          <p className="text-lg text-slate-500 mb-8">Browse our complete range of pharmaceutical products</p>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-700"
                data-testid="input-search-products"
              />
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-4 h-4 text-slate-400" />
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  !selectedCategory ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
                data-testid="button-filter-all"
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2",
                    selectedCategory === cat ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                  data-testid={`button-filter-${cat.toLowerCase()}`}
                >
                  {getCategoryIcon(cat)}
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-6 text-slate-500">
          Showing {filteredProducts.length} products
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <GlassCard className="h-full hover:border-primary/30 group bg-white">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    {getCategoryIcon(product.category)}
                  </div>
                  <Link href={`/brands/${product.brandId}`}>
                    <span className={cn("text-xs font-semibold px-2 py-1 rounded-full text-white bg-gradient-to-r cursor-pointer", product.brandColor)}>
                      {product.brandName}
                    </span>
                  </Link>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1" data-testid={`text-product-name-${product.id}`}>{product.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-slate-400 uppercase">{product.category}</span>
                  <span className="text-xs text-slate-300">|</span>
                  <span className="text-xs text-slate-500">{product.strength}</span>
                </div>
                <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-${product.id}`}>₹{product.price}</span>
                    <span className="text-xs text-slate-400 ml-2">{product.packSize}</span>
                  </div>
                  <button 
                    className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
                    data-testid={`button-add-${product.id}`}
                  >
                    Add
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-slate-400 text-lg mb-2">No products found</div>
            <p className="text-slate-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
