import {
    createContext,
    useContext,
    useState,
    ReactNode,
} from "react";

import type { Building } from "../types/building";

type ViewMode = "2d" | "3d";

interface MapContextType {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;

    selectedBuilding: Building | null;
    setSelectedBuilding: (
        building: Building | null
    ) => void;
}

const MapContext = createContext<MapContextType | undefined>(
    undefined
);

interface MapProviderProps {
    children: ReactNode;
}

export function MapProvider({
    children,
}: MapProviderProps) {

    const [viewMode, setViewMode] =
        useState<ViewMode>("2d");

    const [selectedBuilding, setSelectedBuilding] =
        useState<Building | null>(null);

    return (
        <MapContext.Provider
            value={{
                viewMode,
                setViewMode,

                selectedBuilding,
                setSelectedBuilding,
            }}
        >
            {children}
        </MapContext.Provider>
    );
}

export function useMap() {

    const context = useContext(MapContext);

    if (!context) {
        throw new Error(
            "useMap must be used inside MapProvider"
        );
    }

    return context;
}