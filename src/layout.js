import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, User, Activity } from "lucide-react";

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-sky-400 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-slate-900" />
              </div>
              <span className="text-xl font-semibold text-white">NutriTrack</span>
            </div>

            <nav className="flex items-center gap-8">
              <Link
                to="/"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  location.pathname === "/"
                    ? "bg-sky-400/20 text-sky-400"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
              <Link
                to="/profile"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  location.pathname === "/profile"
                    ? "bg-sky-400/20 text-sky-400"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                }`}
              >
                <User className="w-4 h-4" />
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative">{children}</main>
    </div>
  );
}
