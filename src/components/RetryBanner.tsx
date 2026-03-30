import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

interface RetryBannerProps {
  isRetrying: boolean;
  retryCount: number;
  maxRetries?: number;
}

export function RetryBanner({ isRetrying, retryCount, maxRetries = 3 }: RetryBannerProps) {
  return (
    <AnimatePresence>
      {isRetrying && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-3 py-3 px-5 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm font-medium mb-4"
        >
          <RefreshCw size={15} className="animate-spin shrink-0" />
          <span>
            Connection issue detected. Retrying… (attempt {retryCount}/{maxRetries})
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
