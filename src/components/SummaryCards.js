import React from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
} from "lucide-react";
import useStore from "../store/useStore";
import { formatCurrency } from "../utils/helpers";

const cards = [
  {
    key: "totalBalance",
    label: "Total Balance",
    icon: Wallet,
    color: "from-primary-500 to-primary-600",
    bgLight: "bg-primary-50",
    bgDark: "dark:bg-primary-900/20",
    textColor: "text-primary-600 dark:text-primary-400",
  },
  {
    key: "totalIncome",
    label: "Total Income",
    icon: TrendingUp,
    color: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
    bgDark: "dark:bg-emerald-900/20",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "totalExpenses",
    label: "Total Expenses",
    icon: TrendingDown,
    color: "from-red-500 to-red-600",
    bgLight: "bg-red-50",
    bgDark: "dark:bg-red-900/20",
    textColor: "text-red-600 dark:text-red-400",
  },
  {
    key: "transactionCount",
    label: "Transactions",
    icon: ArrowLeftRight,
    color: "from-violet-500 to-violet-600",
    bgLight: "bg-violet-50",
    bgDark: "dark:bg-violet-900/20",
    textColor: "text-violet-600 dark:text-violet-400",
  },
];

export default function SummaryCards() {
  const getSummary = useStore((s) => s.getSummary);
  const summary = getSummary();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        const value = summary[card.key];
        const display =
          card.key === "transactionCount"
            ? value.toLocaleString()
            : formatCurrency(value);

        return (
          <div
            key={card.key}
            className="card-hover animate-fade-in"
            style={{ animationDelay: `${idx * 75}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {display}
                </p>
              </div>
              <div
                className={`p-2.5 rounded-xl ${card.bgLight} ${card.bgDark}`}
              >
                <Icon size={22} className={card.textColor} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
