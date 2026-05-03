import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export const Preloader = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-100000 bg-obsidian flex flex-col items-center justify-center"
        >
          <div className="relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="h-px bg-gold mb-8 w-48 mx-auto"
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-center"
            >
              <h1 className="font-serif text-3xl tracking-[0.6em] text-gold uppercase mb-2">L'ESSENCE</h1>
              <p className="font-sans text-[8px] tracking-[0.4em] text-on-surface-variant uppercase opacity-60">
                A Symphony of Senses
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 40 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="w-px bg-gold/30 mt-12"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
