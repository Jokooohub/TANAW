import ViewSwitcher from "./ViewSwitcher";

function CampusHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 px-6">

      <h1 className="text-xl font-bold text-white">
        Campus Map
      </h1>

      <ViewSwitcher />

    </header>
  );
}

export default CampusHeader;