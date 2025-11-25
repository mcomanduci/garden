"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sprout, X } from "lucide-react";
import type { Tier } from "@/lib/gameData";
import { modalVariants } from "@/lib/constants";
import { useState } from "react";

interface PlantingModalProps {
  isOpen: boolean;
  selectedSeed: Tier | null;
  onClose: () => void;
  onConfirm: (taskTitle: string) => void;
}

export const PlantingModal = ({
  isOpen,
  selectedSeed,
  onClose,
  onConfirm,
}: PlantingModalProps) => {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleConfirm = () => {
    if (newTaskTitle.trim()) {
      onConfirm(newTaskTitle);
      setNewTaskTitle("");
    }
  };

  const handleClose = () => {
    setNewTaskTitle("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside box
            className="bg-stone-800 border border-stone-700 p-6 rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden"
          >
            {/* Subtle background tier color */}
            <div
              className={`absolute top-0 left-0 w-full h-1 ${
                selectedSeed === "basic"
                  ? "bg-green-500"
                  : selectedSeed === "rare"
                  ? "bg-purple-500"
                  : "bg-orange-500"
              }`}
            />

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Sprout
                  className={
                    selectedSeed === "basic"
                      ? "text-green-400"
                      : selectedSeed === "rare"
                      ? "text-purple-400"
                      : "text-orange-400"
                  }
                />
                Plant {selectedSeed} seed
              </h2>
              <button
                type="button"
                onClick={handleClose}
                className="text-stone-500 hover:text-stone-300"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-6">
              <label
                htmlFor="task-title-input"
                className="block text-xs uppercase text-stone-500 font-bold mb-2 tracking-wider"
              >
                Task Title
              </label>
              <input
                id="task-title-input"
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
                placeholder="What are you focusing on?"
                className="w-full bg-stone-900/80 border border-stone-700 rounded-xl p-4 text-lg text-white placeholder-stone-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleConfirm}
                disabled={!newTaskTitle.trim()}
                className={`px-6 py-3 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all w-full flex justify-center items-center gap-2
                    ${
                      selectedSeed === "basic"
                        ? "bg-green-600 hover:bg-green-500 shadow-green-900/30"
                        : selectedSeed === "rare"
                        ? "bg-purple-600 hover:bg-purple-500 shadow-purple-900/30"
                        : "bg-orange-600 hover:bg-orange-500 shadow-orange-900/30"
                    } shadow-lg hover:shadow-xl hover:-translate-y-0.5`}
              >
                <Sprout size={18} /> Plant & Focus
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
