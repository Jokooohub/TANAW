import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { defaultBuildingStyle } from "./BuildingStyles";

import GeoJSON from "ol/format/GeoJSON";

// import Style from "ol/style/Style";
// import Fill from "ol/style/Fill";
// import Stroke from "ol/style/Stroke";

export function createBuildingsLayer() {
  return new VectorLayer({
    source: new VectorSource({
      url: "/geojson/buildings.geojson",

      format: new GeoJSON({
        dataProjection: "EPSG:3857",
        featureProjection: "EPSG:3857",
      }),
    }),

    style: defaultBuildingStyle,

    // style: new Style({
    //   fill: new Fill({
    //     color: "rgba(0, 122, 255, 0.30)",
    //   }),

    //   stroke: new Stroke({
    //     color: "#007AFF",
    //     width: 2,
    //   }),
    // }),

  });
}