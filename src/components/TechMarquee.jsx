import { motion, useReducedMotion } from 'framer-motion';

const ITEMS = [
  'CORE_JAVA',
  'SPRING_BOOT',
  'ANGULAR_15',
  'REACT_18',
  'NODE_EXPRESS',
  'MONGODB',
  'FLUTTER_DART',
  'RXJS',
  'TYPESCRIPT',
  'REST_APIS',
  '200+_DSA',
  'AI_EVALUATION',
  'VERCEL_RENDER',
];

export default function TechMarquee() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden border-y border-white/[0.08] bg-[#101417]/80 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#090B0D] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#090B0D] to-transparent z-10" />

      {reducedMotion ? (
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-4 px-4 font-mono text-xs text-[#77828C]">
          {ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ) : (
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-7"
        >
          {[...ITEMS, ...ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 font-mono text-xs tracking-wider text-[#77828C] whitespace-nowrap"
            >
              <span className="h-1 w-1 rounded-full bg-[#C6FF5E]" />
              <span className="hover:text-[#E9EDF0] transition-colors">{item}</span>
            </span>
          ))}
        </motion.div>
      )}
    </div>
  );
}
