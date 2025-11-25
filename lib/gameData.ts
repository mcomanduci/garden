// lib/gameData.ts

export type Tier = "basic" | "rare" | "extinct";
export type GrowthStage = 0 | 1 | 2 | 3 | 4 | 5;

export interface PlantType {
  id: string;
  name: string;
  tier: Tier;
  description: string;
  emoji: string;
  color: string;
}

export interface SeedBank {
  basic: number;
  rare: number;
  extinct: number;
}

export interface GardenPlot {
  id: string;
  taskTitle: string;
  plantedAt: number;
  tier: Tier;
  revealedPlantId: string | null;
  isMature: boolean;
}

export const CATALOGUE: PlantType[] = [
  // --- BASIC TIER (Common, Cozy, Slight Magic) ---
  {
    id: "b1",
    name: "Whispering Grass",
    tier: "basic",
    description: "Makes a soft humming sound when the wind blows.",
    emoji: "🌾",
    color: "text-green-400",
  },
  {
    id: "b2",
    name: "Sun Button",
    tier: "basic",
    description: "A small flower that always faces the cursor.",
    emoji: "🌼",
    color: "text-yellow-400",
  },
  {
    id: "b3",
    name: "Coffee Bean Bush",
    tier: "basic",
    description: "Smells like Monday mornings.",
    emoji: "☕",
    color: "text-amber-700",
  },
  {
    id: "b4",
    name: "Paper Leaf",
    tier: "basic",
    description: "Its leaves feel distinctively like A4 paper.",
    emoji: "📄",
    color: "text-slate-400",
  },
  {
    id: "b5",
    name: "Clock Vine",
    tier: "basic",
    description: "Blooms once every hour, on the hour.",
    emoji: "🕓",
    color: "text-blue-400",
  },
  {
    id: "b6",
    name: "Sticky Note Succulent",
    tier: "basic",
    description: "You can peel the leaves off and write on them.",
    emoji: "📝",
    color: "text-yellow-200",
  },
  {
    id: "b7",
    name: "Static Shrub",
    tier: "basic",
    description: "Touching it feels like a fuzzy TV screen.",
    emoji: "📺",
    color: "text-gray-400",
  },
  {
    id: "b8",
    name: "Raindrop Radish",
    tier: "basic",
    description: "It is always wet, even in a drought.",
    emoji: "💧",
    color: "text-cyan-300",
  },
  {
    id: "b9",
    name: "Wifi Weed",
    tier: "basic",
    description: "Remarkably, it boosts signal strength nearby.",
    emoji: "📶",
    color: "text-emerald-500",
  },
  {
    id: "b10",
    name: "Coin Clover",
    tier: "basic",
    description: 'Makes a "cha-ching" sound when harvested.',
    emoji: "🪙",
    color: "text-yellow-500",
  },

  // --- RARE TIER (Elemental, Impressive, Valuable) ---
  {
    id: "r1",
    name: "Crystal Rose",
    tier: "rare",
    description: "Reflects light in colors that dont exist.",
    emoji: "💎",
    color: "text-cyan-300",
  },
  {
    id: "r2",
    name: "Midnight Tulip",
    tier: "rare",
    description: "Only glows when you are working late.",
    emoji: "🌷",
    color: "text-purple-500",
  },
  {
    id: "r3",
    name: "Golden Apple",
    tier: "rare",
    description: "Rumored to grant focus to those who eat it.",
    emoji: "🍎",
    color: "text-yellow-300",
  },
  {
    id: "r4",
    name: "Thunder Cactus",
    tier: "rare",
    description: "Sparks slightly when touched.",
    emoji: "🌵",
    color: "text-lime-500",
  },
  {
    id: "r5",
    name: "Echo Fern",
    tier: "rare",
    description: "Repeats the last thing you said to it.",
    emoji: "🌿",
    color: "text-emerald-600",
  },
  {
    id: "r6",
    name: "Levitating Lavender",
    tier: "rare",
    description: "It refuses to touch the dirt.",
    emoji: "🛸",
    color: "text-indigo-300",
  },
  {
    id: "r7",
    name: "Neon Palm",
    tier: "rare",
    description: "Vibrates with a low synth-wave hum.",
    emoji: "🌴",
    color: "text-fuchsia-500",
  },
  {
    id: "r8",
    name: "Magma Marigold",
    tier: "rare",
    description: "Warm to the touch. Do not water.",
    emoji: "🌋",
    color: "text-red-500",
  },
  {
    id: "r9",
    name: "Binary Bonsai",
    tier: "rare",
    description: "Its branches grow in perfect powers of two.",
    emoji: "🤖",
    color: "text-green-500",
  },
  {
    id: "r10",
    name: "Mirror Maize",
    tier: "rare",
    description: "You can see your own reflection in the corn.",
    emoji: "🪞",
    color: "text-slate-200",
  },

  // --- EXTINCT TIER (Reality-Bending, Cosmic, Legendary) ---
  {
    id: "e1",
    name: "Phoenix Orchid",
    tier: "extinct",
    description: "Burns to ash and reforms every day.",
    emoji: "🔥",
    color: "text-orange-500",
  },
  {
    id: "e2",
    name: "Void Root",
    tier: "extinct",
    description: "Stares back at you.",
    emoji: "👁️",
    color: "text-violet-900",
  },
  {
    id: "e3",
    name: "Starry Night",
    tier: "extinct",
    description: "Contains a tiny galaxy in its petals.",
    emoji: "✨",
    color: "text-indigo-400",
  },
  {
    id: "e4",
    name: "Time Keeper",
    tier: "extinct",
    description: "Freezes time around it (metaphorically).",
    emoji: "⏳",
    color: "text-amber-200",
  },
  {
    id: "e5",
    name: "Dragon Snap",
    tier: "extinct",
    description: "Be careful, it bites.",
    emoji: "🐲",
    color: "text-red-600",
  },
  {
    id: "e6",
    name: "Quantum Quince",
    tier: "extinct",
    description: "It exists in two places at once.",
    emoji: "⚛️",
    color: "text-violet-400",
  },
  {
    id: "e7",
    name: "Glitch Gardenia",
    tier: "extinct",
    description: "It looks like a rendering error.",
    emoji: "👾",
    color: "text-pink-600",
  },
  {
    id: "e8",
    name: "Angel Wing",
    tier: "extinct",
    description: "Feathers fall from it instead of leaves.",
    emoji: "🪽",
    color: "text-stone-100",
  },
  {
    id: "e9",
    name: "Nebula Ivy",
    tier: "extinct",
    description: "Climbs on air, weaving constellations.",
    emoji: "🌌",
    color: "text-blue-500",
  },
  {
    id: "e10",
    name: "The Singularity",
    tier: "extinct",
    description: "The center is impossibly heavy.",
    emoji: "⚫",
    color: "text-stone-500",
  },
];
