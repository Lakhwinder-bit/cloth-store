import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function ToastContainer() {
  const { toasts } = useStore();

  return (
    <div
      className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] flex flex-col items-center gap-2 pointer-events-none w-[calc(100%-2rem)] max-w-sm"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#0E0E0E] text-white px-4 py-2.5 text-[11px] font-display uppercase tracking-[0.12em] border border-white/10 shadow-lg"
          >
            <Check size={13} strokeWidth={2.5} className="text-[#C2B59F] shrink-0" />
            <span className="truncate">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
