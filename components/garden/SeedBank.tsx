import type { SeedBank as SeedBankType, Tier } from "@/lib/gameData";
import { SeedButton } from "./SeedButton";

interface SeedBankProps {
  inventory: SeedBankType;
  onPlantSeed: (tier: Tier) => void;
}

export const SeedBank = ({ inventory, onPlantSeed }: SeedBankProps) => {
  return (
    <div className="bg-stone-800 p-4 rounded-xl shadow-lg mb-6 flex gap-4 items-center border border-stone-700 shrink-0 relative z-10">
      <span className="text-xs uppercase tracking-wider font-semibold text-stone-500">
        Seed Bank
      </span>
      <SeedButton
        tier="basic"
        count={inventory.basic}
        onClick={() => onPlantSeed("basic")}
        colorCls="green"
      />
      <SeedButton
        tier="rare"
        count={inventory.rare}
        onClick={() => onPlantSeed("rare")}
        colorCls="purple"
      />
      <SeedButton
        tier="extinct"
        count={inventory.extinct}
        onClick={() => onPlantSeed("extinct")}
        colorCls="orange"
      />
    </div>
  );
};
