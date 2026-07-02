import Style from "ol/style/Style";
import Fill from "ol/style/Fill";
import Stroke from "ol/style/Stroke";

export const defaultBuildingStyle = new Style({

    fill: new Fill({

        color: "rgba(0,122,255,0.25)",

    }),

    stroke: new Stroke({

        color: "#007AFF",

        width: 2,

    }),

});

export const selectedBuildingStyle = new Style({

    fill: new Fill({

        color: "rgba(255,193,7,0.45)",

    }),

    stroke: new Stroke({

        color: "#FFC107",

        width: 4,

    }),

});

