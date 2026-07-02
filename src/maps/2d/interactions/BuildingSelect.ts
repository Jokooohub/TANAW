import Map from "ol/Map";
import Feature from "ol/Feature";

import { mapFeatureToBuilding }

from "../mappers/BuildingMapper";

import type { Building }

from "../../../types/building";

import {

defaultBuildingStyle,

selectedBuildingStyle,

} from "../layers/BuildingStyles";

export function enableBuildingSelection(

    map: Map,

    setSelectedBuilding: (

        building: Building | null

    ) => void

) {

    let selectedFeature:

        Feature | null = null;

    map.on("click",(event)=>{

        const feature =

            map.forEachFeatureAtPixel(

                event.pixel,

                f=>f as Feature

            );

        if(!feature){

            if(selectedFeature){

                selectedFeature.setStyle(

                    defaultBuildingStyle

                );

            }

            selectedFeature=null;

            setSelectedBuilding(null);

            return;

        }

        if(selectedFeature){

            selectedFeature.setStyle(

                defaultBuildingStyle

            );

        }

        feature.setStyle(

            selectedBuildingStyle

        );

        selectedFeature=feature;

        const building=

            mapFeatureToBuilding(feature);

        console.log(building);

        setSelectedBuilding(building);

    });

}