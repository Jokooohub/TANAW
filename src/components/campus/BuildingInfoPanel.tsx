import { useMap } from "../../contexts/MapContext";

function BuildingInfoPanel() {

    const { selectedBuilding } = useMap();

    if (!selectedBuilding) {

        return (

            <aside className="h-full border-l border-white/10 bg-[#0F1F17] p-6">

                <h2 className="mb-4 text-xl font-bold text-white">
                    Building Information
                </h2>

                <p className="text-sm text-gray-400">
                    Click a building to view its details.
                </p>

            </aside>

        );

    }

    return (

        <aside className="h-full border-l border-white/10 bg-[#0F1F17] p-6">

            <h2 className="mb-6 text-2xl font-bold text-white">

                {selectedBuilding.name}

            </h2>

            <div className="space-y-4">

                <InfoRow
                    label="Type"
                    value={selectedBuilding.type}
                />

                <InfoRow
                    label="Condition"
                    value={selectedBuilding.condition}
                />

                <InfoRow
                    label="Year Built"
                    value={selectedBuilding.year}
                />

                <InfoRow
                    label="Area"
                    value={`${selectedBuilding.area} m²`}
                />

                <InfoRow
                    label="Height"
                    value={`${selectedBuilding.height} m`}
                />

            </div>

            <button
                className="mt-8 w-full rounded-lg bg-csu-green py-3 font-semibold text-white transition hover:opacity-90"
            >
                View in 3D
            </button>

        </aside>

    );

}

interface InfoRowProps {

    label: string;

    value: string | number;

}

function InfoRow({

    label,

    value,

}: InfoRowProps) {

    return (

        <div className="flex justify-between border-b border-white/10 pb-2">

            <span className="text-gray-400">

                {label}

            </span>

            <span className="font-medium text-white">

                {value}

            </span>

        </div>

    );

}

export default BuildingInfoPanel;