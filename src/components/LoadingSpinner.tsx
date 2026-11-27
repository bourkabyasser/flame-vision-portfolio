import { motion } from 'framer-motion';

export default function LoadingSpinner() {
  return (
    <div className="flex h-40 items-center justify-center" role="status" aria-label="Loading">
      <div className="relative h-9 w-9 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-white/15" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-orange-500 border-r-white/70"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </div>
  );
}
