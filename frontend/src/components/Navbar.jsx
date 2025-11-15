import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const active = (path) =>
    pathname === path
      ? "text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 rounded-lg shadow-lg"
      : "text-gray-700 hover:text-blue-600 transition";

  return (
    <nav className="backdrop-blur-xl bg-white/80 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Hushh Wallet
        </Link>

        <div className="flex space-x-4">
          <Link to="/" className={active("/")}>Home</Link>
          <Link to="/cards" className={active("/cards")}>Cards</Link>
          <Link to="/audit-logs" className={active("/audit-logs")}>Audit Logs</Link>
        </div>
      </div>
    </nav>
  );
}
