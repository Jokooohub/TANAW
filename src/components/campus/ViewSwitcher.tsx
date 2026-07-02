import { useMap } from "../../contexts/MapContext";

function ViewSwitcher() {
  const {
    viewMode,
    setViewMode,
  } = useMap();

  return (
    <div className="flex gap-2 rounded-xl border border-white/10 bg-[#0B1B13] p-1">

      <button
        onClick={() => setViewMode("2d")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
          viewMode === "2d"
            ? "bg-csu-green text-white"
            : "text-gray-400"
        }`}
      >
        2D Map
      </button>

      <button
        onClick={() => setViewMode("3d")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
          viewMode === "3d"
            ? "bg-csu-green text-white"
            : "text-gray-400"
        }`}
      >
        3D Map
      </button>

    </div>
  );
}

export default ViewSwitcher;