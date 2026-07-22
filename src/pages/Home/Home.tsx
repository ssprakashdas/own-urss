import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
      <h1 className="text-5xl font-bold text-blue-700">Own Urs</h1>

      <p className="mt-4 text-xl text-gray-600">Driver for a Day</p>

      <div className="mt-10 flex gap-4">
        <Link
          to="/login"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="rounded-lg border border-blue-600 px-6 py-3 text-blue-600 hover:bg-blue-50"
        >
          Register
        </Link>
      </div>
    </div>
  );
}