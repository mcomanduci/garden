import { ACTIVE_DURATION } from "./constants";
import { CATALOGUE, type PlantType, type Tier } from "./gameData";

export const getGrowthStage = (
  plantedAt: number,
  isMature: boolean
): number => {
  if (isMature) return 5;
  const elapsed = Date.now() - plantedAt;
  const stage = Math.floor(elapsed / ACTIVE_DURATION);
  // Allow it to reach 5 so the button unlocks
  return stage > 5 ? 5 : stage;
};

export const getRandomPlant = (tier: Tier): PlantType => {
  const candidates = CATALOGUE.filter((p) => p.tier === tier);
  return candidates[Math.floor(Math.random() * candidates.length)];
};

export const rollLoot = (completedTier: Tier): Tier => {
  const roll = Math.random();
  if (completedTier === "basic") {
    return roll < 0.6 ? "basic" : "rare";
  } else if (completedTier === "rare") {
    if (roll < 0.6) return "basic";
    if (roll < 0.9) return "rare";
    return "extinct";
  } else {
    return roll < 0.8 ? "rare" : "extinct";
  }
};
