import { useEffect, useRef } from "react";

import { useMap }
from "../../contexts/MapContext";

import { createBuildingsLayer }
from "./layers/BuildingsLayer";

import { enableBuildingSelection }
from "./interactions/BuildingSelect";

import Map from "ol/Map";
import View from "ol/View";

import TileLayer from "ol/layer/Tile";

import XYZ from "ol/source/XYZ";

import { fromLonLat }
from "ol/proj";

import "ol/ol.css";

function Map2D() {

    const mapRef = useRef<HTMLDivElement>(null);

    const {

        setSelectedBuilding,

    } = useMap();

    useEffect(() => {

        if (!mapRef.current) return;

        const buildingsLayer =
            createBuildingsLayer();

        buildingsLayer
            .getSource()
            ?.on("featuresloadend", () => {

                console.log(

                    "Buildings loaded:",

                    buildingsLayer
                        .getSource()
                        ?.getFeatures()
                        .length

                );

            });

        const map = new Map({

            target: mapRef.current,

            layers: [

                new TileLayer({

                    source: new XYZ({

                        url:
                        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",

                    }),

                }),

                buildingsLayer,

            ],

            view: new View({

                center: fromLonLat([

                    125.5970,

                    8.9560,

                ]),

                zoom: 16.7,

            }),

        });

        enableBuildingSelection(

            map,

            setSelectedBuilding

        );

        return () => {

            map.setTarget(undefined);

        };

    }, [setSelectedBuilding]);

    return (

        <div

            ref={mapRef}

            className="h-full w-full"

        />

    );

}

export default Map2D;