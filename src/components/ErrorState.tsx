import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, WifiOff } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      role="alert"
      aria-live="assertive"
    >
      {/* Icon */}
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center">
          <WifiOff size={36} className="text-red-400" />
        </div>
        <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-100 flex items-center justify-center">
          <AlertTriangle size={14} className="text-amber-600" />
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Failed to Load Products
      </h2>
      <p className="text-gray-500 text-sm leading-relaxed max-w-md mb-8">
        {message}
      </p>

      <button
        onClick={onRetry}
        aria-label="Retry loading products"
        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-all duration-200 shadow-md shadow-blue-600/25 hover:shadow-lg hover:shadow-blue-600/30 active:scale-95"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </motion.div>
  );
}
