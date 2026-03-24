import { motion } from 'framer-motion';
import { ChevronRight, Shield } from 'lucide-react';

export default function PrismRiskBanner({ onClick }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      onClick={onClick}
      className="w-full mt-6 group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-primary/5 px-6 py-4 flex items-center justify-between transition-all duration-300 hover:border-primary/40 hover:bg-primary/10">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Shield className="w-5 h-5 text-primary" />
          </motion.div>
          <span className="text-sm font-medium text-primary">
            PRISM Risk Assessment Available
          </span>
        </div>
        <ChevronRight className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </motion.button>
  );
}
