import { Link } from "react-router-dom";
import { FaCarSide } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-600"
        >
          <FaCarSide />
          <span>Own Urs</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#features" className="hover:text-blue-600">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-blue-600">
            How it Works
          </a>

          <Link
            to="/login"
            className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
}