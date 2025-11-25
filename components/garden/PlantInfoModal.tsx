import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { CATALOGUE } from "@/lib/gameData";
import { modalVariants } from "@/lib/constants";

interface PlantInfoModalProps {
  plantId: string | null;
  collection: Record<string, number>;
  onClose: () => void;
}

export const PlantInfoModal = ({
  plantId,
  collection,
  onClose,
}: PlantInfoModalProps) => {
  if (!plantId) return null;

  const plant = CATALOGUE.find((p) => p.id === plantId);
  const count = collection[plantId] || 0;
  if (!plant) return null;

  const isLocked = count === 0;

  const tierBg =
    plant.tier === "basic"
      ? "from-green-500/20"
      : plant.tier === "rare"
      ? "from-purple-500/20"
      : "from-orange-500/20";
  const tierText =
    plant.tier === "basic"
      ? "text-green-400"
      : plant.tier === "rare"
      ? "text-purple-400"
      : "text-orange-400";

  return (
    <AnimatePresence>
      {plantId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="bg-stone-800 border-2 border-stone-700 p-8 rounded-3xl w-full max-w-sm shadow-2xl text-center relative overflow-hidden group"
          >
            {/* Background Glow */}
            <div
              className={`absolute -top-20 -left-20 w-64 h-64 bg-linear-to-br ${tierBg} to-transparent blur-3xl pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity`}
            ></div>

            <div className="relative z-10">
              <button
                type="button"
                onClick={onClose}
                className="absolute -top-2 -right-2 text-stone-500 hover:text-stone-300 transition-colors"
              >
                <X />
              </button>
              <div className="text-7xl mb-6 drop-shadow-2xl filter hover:scale-110 transition-transform cursor-grab active:cursor-grabbing">
                {isLocked ? "?" : plant.emoji}
              </div>
              <h2
                className={`text-2xl font-bold mb-3 ${
                  isLocked ? "text-stone-500" : plant.color
                }`}
              >
                {isLocked ? "Unknown Flora" : plant.name}
              </h2>
              <p className="text-stone-400 italic mb-8 text-sm leading-relaxed px-4">
                {isLocked
                  ? "Complete tasks to discover this species."
                  : `"${plant.description}"`}
              </p>

              <div className="flex justify-center gap-4 text-xs font-mono text-stone-500 border-t border-stone-700/50 pt-6">
                <div className="flex flex-col items-center bg-stone-900/50 p-3 rounded-lg min-w-20">
                  <span className="mb-1 uppercase tracking-wider font-semibold">
                    TIER
                  </span>
                  <span className={`uppercase font-bold text-sm ${tierText}`}>
                    {plant.tier}
                  </span>
                </div>
                <div className="flex flex-col items-center bg-stone-900/50 p-3 rounded-lg min-w-20">
                  <span className="mb-1 uppercase tracking-wider font-semibold">
                    FOUND
                  </span>
                  <span className="text-white font-bold text-sm">{count}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
