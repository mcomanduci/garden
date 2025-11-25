"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sprout } from "lucide-react";
import type { GardenPlot as GardenPlotType } from "@/lib/gameData";
import { GardenPlot } from "./GardenPlot";

interface GardenGridProps {
  plots: GardenPlotType[];
  onHarvest: (plotId: string) => void;
  onDelete: (plotId: string) => void;
  onPlantClick: (plantId: string) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export const GardenGrid = ({
  plots,
  onHarvest,
  onDelete,
  onPlantClick,
  containerRef,
}: GardenGridProps) => {
  return (
    <div className="flex-1 overflow-y-auto min-h-0 relative" ref={containerRef}>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-20 absolute inset-0 h-full w-full">
        <AnimatePresence mode="popLayout">
          {plots.map((plot) => (
            <GardenPlot
              key={plot.id}
              plot={plot}
              onHarvest={onHarvest}
              onDelete={onDelete}
              onPlantClick={onPlantClick}
            />
          ))}
        </AnimatePresence>

        {/* Empty State Helper */}
        {plots.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full flex flex-col items-center justify-center h-64 text-stone-600 border-2 border-dashed border-stone-800 rounded-xl"
          >
            <Sprout size={48} className="mb-4 opacity-30" />
            <p>Your garden is empty.</p>
            <p className="text-sm">Select a seed above to plant a task.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
