import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import useStore from "../store/useStore";
import { CATEGORY_COLORS } from "../data/mockData";
import { formatCurrency } from "../utils/helpers";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3">
      <p className="text-sm font-medium text-gray-900 dark:text-white">
        {d.name}
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {formatCurrency(d.value)} ({d.payload.percent}%)
      </p>
    </div>
  );
}

export default function SpendingBreakdownChart() {
  const transactions = useStore((s) => s.transactions);

  const data = React.useMemo(() => {
    const categoryTotals = {};

    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        categoryTotals[t.category] =
          (categoryTotals[t.category] || 0) + t.amount;
      });

    const total = Object.values(categoryTotals).reduce(
      (sum, v) => sum + v,
      0
    );

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({
        name,
        value: Math.round(value),
        percent: ((value / total) * 100).toFixed(1),
        color: CATEGORY_COLORS[name] || "#6b7280",
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  if (!data.length) {
    return (
      <div className="card h-80 flex items-center justify-center text-gray-400 dark:text-gray-500">
        No expense data
      </div>
    );
  }

  return (
    <div className="card animate-fade-in">
      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
        Spending Breakdown
      </h3>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="h-56 w-56 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2 w-full max-h-56 overflow-y-auto">
          {data.map((item) => (
            <div key={item.name} className="flex items-center gap-3 text-sm">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="flex-1 text-gray-700 dark:text-gray-300 truncate">
                {item.name}
              </span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(item.value)}
              </span>
              <span className="text-gray-400 dark:text-gray-500 w-12 text-right">
                {item.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
