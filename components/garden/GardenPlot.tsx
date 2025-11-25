"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Sprout, Trash2 } from "lucide-react";
import { CATALOGUE, type GardenPlot as GardenPlotType } from "@/lib/gameData";
import { getGrowthStage } from "@/lib/game-helpers";
import { plotVariants, revealVariants } from "@/lib/constants";

interface GardenPlotProps {
  plot: GardenPlotType;
  onHarvest: (plotId: string) => void;
  onDelete: (plotId: string) => void;
  onPlantClick: (plantId: string) => void;
}

export const GardenPlot = ({
  plot,
  onHarvest,
  onDelete,
  onPlantClick,
}: GardenPlotProps) => {
  const stage = getGrowthStage(plot.plantedAt, plot.isMature);
  const plantDetails = plot.revealedPlantId
    ? CATALOGUE.find((p) => p.id === plot.revealedPlantId)
    : null;
  const tierColor =
    plot.tier === "basic"
      ? "bg-green-500"
      : plot.tier === "rare"
      ? "bg-purple-500"
      : "bg-orange-500";

  return (
    <motion.div
      layout // Allows smooth reordering when items are deleted
      variants={plotVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`relative h-56 rounded-xl border-2 p-4 flex flex-col justify-between transition-colors ${
        plot.isMature
          ? "bg-stone-800/80 border-green-900/50"
          : "bg-stone-800 border-stone-700"
      }`}
    >
      {/* Header: Task */}
      <div className="flex justify-between items-start shrink-0 relative z-10 gap-2">
        <h3
          className="text-sm font-medium leading-tight text-stone-300 line-clamp-2"
          title={plot.taskTitle}
        >
          {plot.taskTitle}
        </h3>
        <div className={`w-2 h-2 rounded-full shrink-0 ${tierColor}`} />
      </div>

      {/* Center: Plant Visual Animation */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          {plot.isMature && plantDetails ? (
            // REVEALED PLANT STATE
            <motion.div
              key="mature"
              variants={revealVariants}
              initial="hidden"
              animate="visible"
              className="text-center relative z-10"
            >
              <button
                type="button"
                className="text-6xl drop-shadow-lg filter hover:brightness-110 cursor-pointer transition-all bg-transparent border-0 p-0"
                onClick={() => onPlantClick(plantDetails.id)}
              >
                {plantDetails.emoji}
              </button>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { delay: 0.3 },
                }}
                className={`text-xs mt-3 font-bold ${plantDetails.color}`}
              >
                {plantDetails.name}
              </motion.p>
            </motion.div>
          ) : (
            // GROWING PLANT STATE
            <motion.div
              key="growing"
              exit={{
                scale: 0,
                opacity: 0,
                transition: { duration: 0.2 },
              }}
              className="flex flex-col items-center gap-2 relative z-10"
            >
              {/* The Sprout Icon */}
              <Sprout
                size={32 + stage * 6}
                className={`text-green-${
                  300 + stage * 100
                } transition-all duration-1000 filter drop-shadow-[0_0_8px_rgba(74,222,128,0.3)]`}
              />
              {stage < 5 && (
                <span className="text-xs text-stone-500 uppercase tracking-widest font-semibold">
                  Growing...
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Background Glow for Mature plants */}
        {plot.isMature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-linear-to-t from-green-900/20 via-transparent to-transparent pointer-events-none rounded-xl"
          />
        )}
      </div>

      {/* Footer: Actions */}
      <div className="mt-2 shrink-0 relative z-10">
        {plot.isMature ? (
          <button
            type="button"
            onClick={() => onDelete(plot.id)}
            className="w-full py-2 bg-stone-700/50 hover:bg-stone-700 hover:text-red-300 text-stone-400 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 group"
          >
            <Trash2
              size={14}
              className="group-hover:text-red-400 transition-colors"
            />{" "}
            Clear Spot
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onHarvest(plot.id)}
              disabled={stage < 5}
              className={`flex-1 py-2 rounded-lg flex justify-center items-center gap-2 text-xs font-bold transition-all ${
                stage >= 5
                  ? "bg-green-600 hover:bg-green-500 text-white shadow-[0_0_15px_rgba(22,163,74,0.5)] hover:shadow-[0_0_20px_rgba(22,163,74,0.7)] hover:-translate-y-0.5"
                  : "bg-stone-700 text-stone-500 cursor-not-allowed opacity-70"
              }`}
            >
              {stage >= 5 ? (
                <>
                  <Check size={16} strokeWidth={3} /> Harvest
                </>
              ) : (
                `${stage}/5 Stages`
              )}
            </button>
            <button
              type="button"
              onClick={() => onDelete(plot.id)}
              className="px-3 bg-stone-700 hover:bg-red-900/30 text-stone-400 hover:text-red-400 rounded-lg transition-colors"
              title="Cancel Task (Refunds Seed)"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Progress Bar (Only if growing) */}
      {!plot.isMature && (
        <div className="absolute bottom-0 left-0 h-2 bg-stone-800 w-full rounded-b-xl overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-green-600 to-green-400 transition-all duration-1000 ease-linear relative"
            style={{ width: `${((stage + 0.2) / 5.2) * 100}%` }}
          >
            <div className="absolute right-0 top-0 h-full w-4 bg-white/30 blur-[2px] animate-pulse" />
          </div>
        </div>
      )}
    </motion.div>
  );
};
