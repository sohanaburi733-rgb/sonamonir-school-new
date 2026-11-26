import {AnimatePresence, motion} from 'motion/react';
import {Star} from 'lucide-react';

interface StarCelebrationProps {
  message: string | null;
}

export function StarCelebration({message}: StarCelebrationProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{opacity: 0, y: -16, scale: 0.94}}
          animate={{opacity: 1, y: 0, scale: 1}}
          exit={{opacity: 0, y: -12, scale: 0.96}}
          transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
        >
          <div className="bg-amber-50 border border-amber-300 text-amber-950 shadow-lg rounded-2xl px-5 py-3 flex items-center gap-2.5 whitespace-nowrap">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400 shrink-0" />
            <span className="text-sm font-bold">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
