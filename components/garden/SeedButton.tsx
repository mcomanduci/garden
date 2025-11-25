import type { Tier } from "@/lib/gameData";

interface SeedButtonProps {
  tier: Tier;
  count: number;
  onClick: () => void;
  colorCls: "green" | "purple" | "orange";
}

export const SeedButton = ({
  tier,
  count,
  onClick,
  colorCls,
}: SeedButtonProps) => {
  const bgColors: { [key: string]: string } = {
    green: "bg-green-900/30 hover:bg-green-900/50 border-green-700/50",
    purple: "bg-purple-900/30 hover:bg-purple-900/50 border-purple-700/50",
    orange: "bg-orange-900/30 hover:bg-orange-900/50 border-orange-700/50",
  };
  const dotColors: { [key: string]: string } = {
    green: "bg-green-400 shadow-green-400/50",
    purple: "bg-purple-400 shadow-purple-400/50",
    orange: "bg-orange-400 shadow-orange-400/50",
  };
  const textColors: { [key: string]: string } = {
    green: "text-green-300",
    purple: "text-purple-300",
    orange: "text-orange-300",
  };

  return (
    <button
      type="button"
      disabled={count === 0}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg border transition-all group relative overflow-hidden ${
        count > 0
          ? `${bgColors[colorCls]} cursor-pointer hover:scale-105 hover:shadow-lg`
          : "border-stone-800 bg-stone-800/50 opacity-40 cursor-not-allowed"
      }`}
    >
      <div
        className={`w-3 h-3 rounded-full shadow-[0_0_8px] ${
          count > 0 ? dotColors[colorCls] : "bg-stone-600"
        }`}
      ></div>
      <span className="font-mono font-bold text-lg">{count}</span>
      <span
        className={`text-xs uppercase tracking-wider font-bold ${
          count > 0 ? textColors[colorCls] : "text-stone-500"
        }`}
      >
        {tier}
      </span>
      {count > 0 && (
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity bg-linear-to-r ${
            colorCls === "green"
              ? "from-green-400"
              : colorCls === "purple"
              ? "from-purple-400"
              : "from-orange-400"
          } to-transparent via-white/10 pointer-events-none`}
        ></div>
      )}
    </button>
  );
};
