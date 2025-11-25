import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface CompostAlertProps {
  show: boolean;
  onCompost: () => void;
}

export const CompostAlert = ({ show, onCompost }: CompostAlertProps) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-6 p-4 bg-red-900/20 border border-red-800/50 rounded-xl flex justify-between items-center shrink-0"
        >
          <span className="text-red-300 text-sm animate-pulse">
            You are out of seeds and active tasks!
          </span>
          <button
            type="button"
            onClick={onCompost}
            className="flex items-center gap-2 px-4 py-2 bg-stone-700 hover:bg-stone-600 rounded-lg text-sm transition-colors"
          >
            <RefreshCw size={16} /> Compost (Get 1 Basic Seed)
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
