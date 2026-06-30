import { Link } from "react-router-dom";

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 transition-opacity hover:opacity-90"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-csu-green font-bold text-white shadow-lg">
        T
      </div>

      <div>
        <h1 className="text-lg font-bold text-white">
          TANAW
        </h1>

        <p className="text-xs tracking-wide text-gray-400">
          CSU Smart Campus
        </p>
      </div>
    </Link>
  );
}

export default Logo;