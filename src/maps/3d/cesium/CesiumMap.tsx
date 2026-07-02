import { useEffect, useRef } from "react";
import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";

function CesiumMap() {

    const mapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        if (!mapRef.current) return;

        const viewer = new Cesium.Viewer(mapRef.current, {
            animation: false,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            fullscreenButton: false,
        });

        return () => {
            viewer.destroy();
        };

    }, []);

    return (
        <div
            ref={mapRef}
            className="h-full w-full"
        />
    );
}

export default CesiumMap;