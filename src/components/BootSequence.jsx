import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function BootSequence() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
          className="pointer-events-none fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#090B0D]"
        >
          <div className="w-56 space-y-2 font-mono text-[11px] text-[#77828C]">
            <div className="flex justify-between">
              <span className="text-[#E9EDF0]">NOORAIN.SYS</span>
              <span className="text-[#C6FF5E]">INIT</span>
            </div>
            <div className="h-[2px] w-full bg-[#151A1E] overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#C6FF5E]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

