import { CATALOGUE } from "@/lib/gameData";

interface CatalogueSidebarProps {
  collection: Record<string, number>;
  onPlantSelect: (plantId: string) => void;
}

export const CatalogueSidebar = ({
  collection,
  onPlantSelect,
}: CatalogueSidebarProps) => {
  return (
    <aside className="w-full md:w-80 bg-stone-950 border-l border-stone-900 p-6 overflow-y-auto shrink-0 z-20 shadow-2xl md:shadow-none">
      <h2 className="text-xl font-bold mb-8 text-stone-300 flex items-center gap-2">
        <span className="text-2xl">📖</span> Flora Catalogue
      </h2>

      {["basic", "rare", "extinct"].map((tier) => (
        <div key={tier} className="mb-8">
          <h3
            className={`uppercase text-[10px] font-bold tracking-wider border-b pb-2 mb-4 ${
              tier === "basic"
                ? "text-green-700 border-green-900"
                : tier === "rare"
                ? "text-purple-700 border-purple-900"
                : "text-orange-700 border-orange-900"
            }`}
          >
            {tier} Flora
          </h3>
          <div className="grid grid-cols-5 gap-3">
            {CATALOGUE.filter((p) => p.tier === tier).map((plant) => {
              const count = collection[plant.id] || 0;
              const isUnlocked = count > 0;

              return (
                <button
                  type="button"
                  key={plant.id}
                  onClick={() => onPlantSelect(plant.id)}
                  className={`aspect-square rounded-xl flex items-center justify-center relative transition-all group ${
                    isUnlocked
                      ? "bg-stone-800 hover:bg-stone-700 hover:scale-105 hover:shadow-lg hover:ring-1 ring-stone-600"
                      : "bg-stone-900/50 grayscale opacity-30 cursor-not-allowed"
                  }`}
                >
                  <span
                    className={`text-3xl filter ${
                      isUnlocked ? "group-hover:brightness-110" : "blur-[2px]"
                    }`}
                  >
                    {isUnlocked ? plant.emoji : "?"}
                  </span>
                  {isUnlocked && (
                    <span className="absolute -top-2 -right-2 bg-stone-700 text-stone-200 text-[10px] min-w-5 h-5 px-1 rounded-full flex items-center justify-center border border-stone-900 font-bold shadow-sm">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
};
