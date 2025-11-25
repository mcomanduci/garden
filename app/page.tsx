"use client";

import { useEffect, useRef, useState } from "react";
import { CatalogueSidebar } from "@/components/garden/CatalogueSidebar";
import { CompostAlert } from "@/components/garden/CompostAlert";
import { GardenGrid } from "@/components/garden/GardenGrid";
import { PlantInfoModal } from "@/components/garden/PlantInfoModal";
import { PlantingModal } from "@/components/garden/PlantingModal";
import { SeedBank as SeedBankComponent } from "@/components/garden/SeedBank";
import { getRandomPlant, rollLoot } from "@/lib/game-helpers";
import type { GardenPlot, SeedBank, Tier } from "@/lib/gameData";

export default function ProductivityGarden() {
  // --- STATE ---
  const [isClient, setIsClient] = useState(false);
  const [inventory, setInventory] = useState<SeedBank>({
    basic: 5,
    rare: 0,
    extinct: 0,
  });
  const [plots, setPlots] = useState<GardenPlot[]>([]);
  const [collection, setCollection] = useState<Record<string, number>>({});

  // UI State
  const [isPlanting, setIsPlanting] = useState(false);
  const [selectedSeed, setSelectedSeed] = useState<Tier | null>(null);
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);

  // Refs for scrolling
  const gardensContainerRef = useRef<HTMLDivElement>(null);

  // --- PERSISTENCE ---
  useEffect(() => {
    setIsClient(true);
    const savedData = localStorage.getItem("productivityGarden");
    if (savedData) {
      const { inventory, plots, collection } = JSON.parse(savedData);
      setInventory(inventory);
      setPlots(plots);
      setCollection(collection);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem(
        "productivityGarden",
        JSON.stringify({ inventory, plots, collection })
      );
    }
  }, [inventory, plots, collection, isClient]);

  // Auto-scroll on new plant
  useEffect(() => {
    if (gardensContainerRef.current && plots.length > 0) {
      gardensContainerRef.current.scrollTop =
        gardensContainerRef.current.scrollHeight;
    }
  }, [plots.length]);

  // --- GAME LOOP (Ticker) ---
  useEffect(() => {
    const interval = setInterval(() => {
      setPlots((currentPlots) => [...currentPlots]); // Force re-render to update visual growth bars
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // --- ACTIONS ---
  const startPlanting = (tier: Tier) => {
    if (inventory[tier] > 0) {
      setSelectedSeed(tier);
      setIsPlanting(true);
    }
  };

  const confirmPlant = (taskTitle: string) => {
    if (!selectedSeed || !taskTitle.trim()) return;

    const newPlot: GardenPlot = {
      id: Math.random().toString(36).substr(2, 9),
      taskTitle: taskTitle,
      plantedAt: Date.now(),
      tier: selectedSeed,
      revealedPlantId: null,
      isMature: false,
    };

    setPlots((prev) => [...prev, newPlot]);
    setInventory((prev) => ({
      ...prev,
      [selectedSeed]: prev[selectedSeed] - 1,
    }));

    // Reset UI
    setIsPlanting(false);
    setSelectedSeed(null);
  };

  const harvestPlant = (plotId: string) => {
    const plot = plots.find((p) => p.id === plotId);
    if (!plot) return;

    const plantIdentity = getRandomPlant(plot.tier);
    const rewardSeed = rollLoot(plot.tier);

    // Update Plots (Mark Mature)
    setPlots((prev) =>
      prev.map((p) =>
        p.id === plotId
          ? { ...p, isMature: true, revealedPlantId: plantIdentity.id }
          : p
      )
    );

    // Update Collection
    setCollection((prev) => ({
      ...prev,
      [plantIdentity.id]: (prev[plantIdentity.id] || 0) + 1,
    }));

    // Give Reward
    setInventory((prev) => ({ ...prev, [rewardSeed]: prev[rewardSeed] + 1 }));
  };

  const deletePlot = (plotId: string) => {
    const plot = plots.find((p) => p.id === plotId);
    if (!plot) return;

    setPlots((prev) => prev.filter((p) => p.id !== plotId));
    if (!plot.isMature) {
      setInventory((prev) => ({ ...prev, [plot.tier]: prev[plot.tier] + 1 }));
    }
  };

  const compost = () => {
    if (confirm("Scrounge around for a basic seed?")) {
      setInventory((prev) => ({ ...prev, basic: prev.basic + 1 }));
    }
  };

  const isBankEmpty =
    inventory.basic === 0 && inventory.rare === 0 && inventory.extinct === 0;
  const isGardenEmpty = plots.filter((p) => !p.isMature).length === 0;
  const showCompost = isBankEmpty && isGardenEmpty;

  if (!isClient)
    return (
      <div className="p-10 bg-stone-900 h-screen text-stone-100">
        Loading Garden...
      </div>
    );

  return (
    <main className="h-screen bg-stone-900 text-stone-100 flex flex-col md:flex-row overflow-hidden font-sans">
      {/* LEFT: GARDEN & SEEDS */}
      <div className="flex-1 p-6 flex flex-col relative h-full">
        <header className="mb-6 shrink-0">
          <h1 className="text-3xl font-bold text-green-400 tracking-tight mb-2">
            Productivity Garden
          </h1>
          <p className="text-stone-400 text-sm">
            Plant tasks. Grow focus. Collect rare flora.
          </p>
        </header>

        {/* SEED BANK */}
        <SeedBankComponent inventory={inventory} onPlantSeed={startPlanting} />

        {/* COMPOST FAILSAFE */}
        <CompostAlert show={showCompost} onCompost={compost} />

        {/* GARDEN GRID SCROLL AREA */}
        <GardenGrid
          plots={plots}
          onHarvest={harvestPlant}
          onDelete={deletePlot}
          onPlantClick={setSelectedPlantId}
          containerRef={gardensContainerRef}
        />
      </div>

      {/* RIGHT: CATALOGUE SIDEBAR */}
      <CatalogueSidebar
        collection={collection}
        onPlantSelect={setSelectedPlantId}
      />

      {/* MODALS */}
      <PlantingModal
        isOpen={isPlanting}
        selectedSeed={selectedSeed}
        onClose={() => setIsPlanting(false)}
        onConfirm={confirmPlant}
      />

      <PlantInfoModal
        plantId={selectedPlantId}
        collection={collection}
        onClose={() => setSelectedPlantId(null)}
      />
    </main>
  );
}
