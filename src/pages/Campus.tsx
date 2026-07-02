import CampusHeader from "../components/campus/CampusHeader";
import CampusSidebar from "../components/campus/CampusSidebar";
import CampusViewer from "../components/campus/CampusViewer";
import BuildingInfoPanel from "../components/campus/BuildingInfoPanel";

function Campus() {
  return (
    <div className="flex h-[calc(100vh-90px)] flex-col">

      {/* Header */}
      <CampusHeader />

      {/* Main Workspace */}
      <div className="grid h-[calc(100vh-64px)] grid-cols-[300px_1fr_350px]">

        {/* Sidebar */}
        <CampusSidebar />

        {/* Viewer */}
        <CampusViewer />

        {/* Info */}
        <BuildingInfoPanel />

      </div>

    </div>
  );
}

export default Campus;