"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  if (loading) return null;

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      <Link href="/" className="flex items-center gap-2 font-bold text-lg">
        🧬 Blood Group Predictor
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link href="/dashboard" className="font-semibold text-blue-600">
              Dashboard
            </Link>
            <span className="text-gray-700">Welcome, <b>{user}</b></span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            href="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded font-semibold"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
