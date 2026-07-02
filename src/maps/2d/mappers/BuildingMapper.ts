import Feature from "ol/Feature";

import type { Building } from "../../../types/building";

export function mapFeatureToBuilding(
    feature: Feature
): Building {

    return {

        id: feature.get("Id"),

        name: feature.get("NAME"),

        type: feature.get("TYPE"),

        year: feature.get("YEAR"),

        condition: feature.get("CONDITION"),

        area: feature.get("AREA"),

        height: feature.get("Building_H"),

    };

}