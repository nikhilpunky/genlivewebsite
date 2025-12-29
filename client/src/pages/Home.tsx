import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GlassCard } from "@/components/ui/GlassCard";
import { brands } from "@/data/mockData";
import { motion } from "framer-motion";
import { ArrowRight, Microscope, ShieldCheck, Activity, FlaskConical, HeartPulse, Search } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";
import heroImage from "@assets/stock_images/pharmaceutical_pills_3a9e9b0c.jpg";
import patternImage from "@assets/generated_images/subtle_abstract_scientific_background_pattern.png";
import researchImage from "@assets/stock_images/medical_research_lab_9edd0064.jpg";
import capsuleImage from "@assets/stock_images/capsule_medicine_clo_2ab3b39f.jpg";
import pillsImage from "@assets/stock_images/pharmaceutical_pills_97730ed7.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary/20 selection:text-primary">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[120%] bg-gradient-to-b from-[hsl(232,67%,95%)]/50 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[80%] bg-gradient-to-t from-[hsl(268,100%,95%)]/50 to-transparent rounded-full blur-3xl opacity-60" />
          <img 
            src={patternImage} 
            alt="Pattern" 
            className="absolute inset-0 w-full h-full object-cover opacity-[0.03] mix-blend-multiply" 
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-primary tracking-wide mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[hsl(20,100%,65%)] animate-pulse" />
              INNOVATING FOR TOMORROW
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(20,100%,65%)] via-[hsl(268,100%,58%)] to-[hsl(339,100%,62%)]">
                Medicine Store
              </span>
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-md">
              Browse our complete range of pharmaceutical products with prices. Quality medicines from trusted brands, delivered to your doorstep.
            </p>
            
            {/* Search Bar */}
            <div className="relative mb-8 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search medicines, brands..."
                className="w-full pl-12 pr-4 py-4 rounded-full border border-slate-200 bg-white shadow-lg shadow-slate-200/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-slate-700"
                data-testid="input-search"
              />
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <button 
                  className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1 flex items-center gap-2 group"
                  data-testid="button-browse-products"
                >
                  Browse Products
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <button 
                className="px-8 py-4 rounded-full bg-white border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-all shadow-sm hover:shadow-md"
                onClick={() => document.getElementById('brands')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="button-view-brands"
              >
                View All Brands
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[600px] w-full hidden md:flex items-center justify-center perspective-1000"
          >
             {/* Floating Hero Image Container */}
             <motion.div
               animate={{ y: [0, -20, 0], rotate: [0, 1, 0] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
               className="relative z-10 w-full h-full"
             >
                <div className="absolute inset-4 rounded-[40px] overflow-hidden shadow-2xl shadow-[hsl(232,67%,30%)]/20 border border-white/20 bg-white/10 backdrop-blur-sm">
                   <img 
                      src={heroImage} 
                      alt="Molecular Science" 
                      className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-[2s]" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent mix-blend-overlay" />
                </div>
                
                {/* Floating Cards */}
                <motion.div 
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 4, delay: 1, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-8 bottom-32 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3 w-48"
                >
                  <div className="p-2 bg-[hsl(232,67%,90%)] rounded-lg text-[hsl(232,67%,30%)]">
                    <Microscope size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Research</div>
                    <div className="text-sm font-bold text-slate-800">Clinical Phase 3</div>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-4 top-24 bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl border border-white/50 flex items-center gap-3 w-44"
                >
                  <div className="p-2 bg-[hsl(20,100%,92%)] rounded-lg text-[hsl(20,100%,45%)]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Safety</div>
                    <div className="text-sm font-bold text-slate-800">FDA Approved</div>
                  </div>
                </motion.div>
             </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Brands Section - Now immediately after hero */}
      <section id="brands" className="py-20 relative bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Pharmaceutical Brands</h2>
            <p className="text-slate-500 text-lg">Trusted solutions engineered for specific therapeutic areas, delivering consistent results worldwide.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brands.map((brand, index) => (
              <Link key={brand.id} href={`/brands/${brand.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard className="h-full flex flex-col justify-between group p-0 bg-white overflow-hidden">
                    <div className={cn("h-32 w-full bg-gradient-to-br flex items-center justify-center relative overflow-hidden", brand.color)}>
                      <Activity size={48} className="text-white/30" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{brand.name}</h3>
                      <p className="text-sm font-medium text-slate-500 mb-3">{brand.tagline}</p>
                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{brand.description}</p>
                      <div className="mt-6 flex items-center text-sm font-semibold text-primary">
                        View Products <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/products">
              <button className="px-8 py-4 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 inline-flex items-center gap-2" data-testid="button-view-all-products">
                View All Products
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Product Showcase */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
            >
              <img src={capsuleImage} alt="Pharmaceutical Capsules" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-1">Capsules & Tablets</h3>
                <p className="text-sm text-white/80">Precision-dosed oral medications</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
            >
              <img src={pillsImage} alt="Pharmaceutical Pills" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-1">Injectable Solutions</h3>
                <p className="text-sm text-white/80">Clinical-grade formulations</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-lg group"
            >
              <img src={heroImage} alt="Quality Medicines" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-1">Syrups & Liquids</h3>
                <p className="text-sm text-white/80">Pediatric-friendly formulas</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
            <img src={patternImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center">
             {[
               { number: "50+", label: "Countries Served" },
               { number: "120M", label: "Lives Impacted" },
               { number: "25", label: "Years of Excellence" },
             ].map((stat, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
               >
                 <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-2 font-heading">{stat.number}</div>
                 <div className="text-slate-400 font-medium tracking-wide uppercase text-sm">{stat.label}</div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
