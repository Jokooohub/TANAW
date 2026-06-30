import BuildingCard from "../components/buildings/BuildingCard";
import { buildings } from "../data/buildings";

function Buildings() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        CSU Buildings
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {buildings.map((building) => (
          <BuildingCard
            key={building.id}
            building={building}
          />
        ))}
      </div>

    </div>
  );
}

export default Buildings;