import Map2D from "../../maps/2d/OpenLayersViewer";
import Map3D from "../../maps/3d/Map3D";

import { useMap } from "../../contexts/MapContext";

function CampusViewer() {
  const { viewMode } = useMap();

  return (
    <div className="h-full w-full rounded-xl overflow-hidden">

      {viewMode === "2d" ? (
        <Map2D />
      ) : (
        <Map3D />
      )}

    </div>
  );
}

export default CampusViewer;