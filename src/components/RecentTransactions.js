import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import useStore from "../store/useStore";
import { formatCurrency, formatDate } from "../utils/helpers";

export default function RecentTransactions() {
  const transactions = useStore((s) => s.transactions);
  const setActivePage = useStore((s) => s.setActivePage);
  const recent = transactions.slice(0, 6);

  if (!recent.length) {
    return (
      <div className="card flex flex-col items-center justify-center py-12 text-gray-400 dark:text-gray-500">
        <p>No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h3>
        <button
          onClick={() => setActivePage("transactions")}
          className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
        >
          View all
        </button>
      </div>
      <div className="space-y-3">
        {recent.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-3 py-2 border-b border-gray-100 dark:border-gray-700/50 last:border-0"
          >
            <div
              className={`p-2 rounded-lg ${
                t.type === "income"
                  ? "bg-emerald-50 dark:bg-emerald-900/20"
                  : "bg-red-50 dark:bg-red-900/20"
              }`}
            >
              {t.type === "income" ? (
                <ArrowUpRight
                  size={16}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              ) : (
                <ArrowDownRight
                  size={16}
                  className="text-red-600 dark:text-red-400"
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {t.description}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {t.category} &middot; {formatDate(t.date)}
              </p>
            </div>
            <span
              className={`text-sm font-semibold ${
                t.type === "income"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {t.type === "income" ? "+" : "-"}
              {formatCurrency(t.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
