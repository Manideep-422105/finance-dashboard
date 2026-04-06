import React from "react";
import { Menu, Shield, Eye } from "lucide-react";
import useStore from "../../store/useStore";

export default function Header({ onMenuClick }) {
  const { activePage, role } = useStore();

  const titles = {
    dashboard: "Dashboard",
    transactions: "Transactions",
    insights: "Insights",
  };

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between px-4 sm:px-6 h-16">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
            {titles[activePage] || "Dashboard"}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Role badge */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
              role === "admin"
                ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
            }`}
          >
            {role === "admin" ? <Shield size={14} /> : <Eye size={14} />}
            <span className="capitalize">{role}</span>
          </div>

          {/* Avatar */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
            <span className="text-white text-sm font-medium">JD</span>
          </div>
        </div>
      </div>
    </header>
  );
}
