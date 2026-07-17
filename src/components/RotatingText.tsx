import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = ['UI/UX Designer', 'Web/App Developer', 'Motion Graphics Editor'];

export default function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-8 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="block text-lg font-light tracking-wider text-white md:text-xl"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}