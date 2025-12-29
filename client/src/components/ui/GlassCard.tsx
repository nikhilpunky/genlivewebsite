import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export function GlassCard({ children, className, onClick, hoverEffect = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -5 } : undefined}
      onClick={onClick}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/50 bg-white/40 backdrop-blur-md p-6 shadow-sm transition-all duration-300",
        hoverEffect && "hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 cursor-pointer group",
        className
      )}
    >
      {hoverEffect && (
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      )}
      {children}
    </motion.div>
  );
}
