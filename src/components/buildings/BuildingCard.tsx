import type { Building } from "../../data/buildings";

interface Props {
  building: Building;
}

function BuildingCard({ building }: Props) {
  return (
    <div className="border rounded-lg shadow-md overflow-hidden">
      <img
        src={building.image}
        alt={building.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{building.name}</h2>

        <p>{building.description}</p>

        <p className="mt-2">
          Floors: {building.floors}
        </p>
      </div>
    </div>
  );
}

export default BuildingCard;