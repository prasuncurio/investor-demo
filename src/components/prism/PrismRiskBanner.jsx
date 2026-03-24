import { motion } from 'framer-motion';
import { ChevronRight, Shield } from 'lucide-react';

export default function PrismRiskBanner({ onClick }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.5 }}
      onClick={onClick}
      className="w-full group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-xl border-2 border-teal-200 dark:border-teal-800 bg-gradient-to-r from-teal-50 via-cyan-50 to-teal-50 dark:from-teal-950/30 dark:via-cyan-950/20 dark:to-teal-950/30 px-6 py-5 flex items-center justify-between transition-all duration-300 hover:border-teal-400 dark:hover:border-teal-600 hover:shadow-lg hover:shadow-teal-100 dark:hover:shadow-teal-900/20">
        <div className="absolute top-0 right-0 w-40 h-40 bg-teal-100/40 dark:bg-teal-800/10 rounded-full -translate-y-20 translate-x-20" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-100/40 dark:bg-cyan-800/10 rounded-full translate-y-12 -translate-x-12" />
        <div className="relative flex items-center gap-4">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-md"
          >
            <Shield className="w-5 h-5 text-white" />
          </motion.div>
          <div className="text-left">
            <p className="text-base font-semibold text-teal-800 dark:text-teal-200">
              PRISM Risk Assessment Available
            </p>
            <p className="text-xs text-teal-600 dark:text-teal-400 mt-0.5">
              AI-powered cardiovascular risk analysis beyond standard calculators
            </p>
          </div>
        </div>
        <ChevronRight className="relative w-5 h-5 text-teal-600 dark:text-teal-400 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </motion.button>
  );
}
