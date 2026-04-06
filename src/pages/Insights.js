import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Zap,
  PiggyBank,
  Calendar,
} from "lucide-react";
import useStore from "../store/useStore";
import { CATEGORY_COLORS } from "../data/mockData";
import {
  formatCurrency,
  getMonthYear,
  getMonthName,
  groupByCategory,
} from "../utils/helpers";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3">
      <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
        {label}
      </p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-sm" style={{ color: entry.fill || entry.color }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

function InsightCard({ icon: Icon, iconColor, bgColor, title, value, subtitle }) {
  return (
    <div className="card-hover animate-fade-in">
      <div className="flex items-start gap-3">
        <div className={`p-2.5 rounded-xl ${bgColor}`}>
          <Icon size={20} className={iconColor} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white mt-0.5">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Insights() {
  const transactions = useStore((s) => s.transactions);

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");

    // Category breakdown for expenses
    const categoryGroups = groupByCategory(expenses);
    const categoryTotals = Object.entries(categoryGroups)
      .map(([cat, txns]) => ({
        name: cat,
        total: txns.reduce((s, t) => s + t.amount, 0),
        count: txns.length,
        color: CATEGORY_COLORS[cat] || "#6b7280",
      }))
      .sort((a, b) => b.total - a.total);

    // Highest spending category
    const highestCategory = categoryTotals[0] || null;

    // Lowest spending category
    const lowestCategory = categoryTotals[categoryTotals.length - 1] || null;

    // Monthly comparison
    const monthlyExpenses = {};
    const monthlyIncome = {};
    expenses.forEach((t) => {
      const key = getMonthYear(t.date);
      monthlyExpenses[key] = (monthlyExpenses[key] || 0) + t.amount;
    });
    incomes.forEach((t) => {
      const key = getMonthYear(t.date);
      monthlyIncome[key] = (monthlyIncome[key] || 0) + t.amount;
    });

    const months = [
      ...new Set([
        ...Object.keys(monthlyExpenses),
        ...Object.keys(monthlyIncome),
      ]),
    ].sort();

    const monthlyComparison = months.map((m) => ({
      month: getMonthName(m + "-01"),
      Income: Math.round(monthlyIncome[m] || 0),
      Expenses: Math.round(monthlyExpenses[m] || 0),
      Savings: Math.round((monthlyIncome[m] || 0) - (monthlyExpenses[m] || 0)),
    }));

    // Average monthly spending
    const avgMonthlySpending =
      months.length > 0
        ? expenses.reduce((s, t) => s + t.amount, 0) / months.length
        : 0;

    // Average monthly income
    const avgMonthlyIncome =
      months.length > 0
        ? incomes.reduce((s, t) => s + t.amount, 0) / months.length
        : 0;

    // Savings rate
    const savingsRate =
      avgMonthlyIncome > 0
        ? ((avgMonthlyIncome - avgMonthlySpending) / avgMonthlyIncome) * 100
        : 0;

    // Biggest single transaction
    const biggestExpense = expenses.reduce(
      (max, t) => (t.amount > (max?.amount || 0) ? t : max),
      null
    );

    // Current month vs previous month
    let monthOverMonth = null;
    if (months.length >= 2) {
      const curr = monthlyExpenses[months[months.length - 1]] || 0;
      const prev = monthlyExpenses[months[months.length - 2]] || 0;
      if (prev > 0) {
        monthOverMonth = ((curr - prev) / prev) * 100;
      }
    }

    return {
      categoryTotals,
      highestCategory,
      lowestCategory,
      monthlyComparison,
      avgMonthlySpending,
      avgMonthlyIncome,
      savingsRate,
      biggestExpense,
      monthOverMonth,
    };
  }, [transactions]);

  if (!transactions.length) {
    return (
      <div className="card flex flex-col items-center justify-center py-16 text-gray-400 dark:text-gray-500">
        <Zap size={40} className="mb-3" />
        <p className="text-lg font-medium">No data yet</p>
        <p className="text-sm">Add some transactions to see insights</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Key Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {insights.highestCategory && (
          <InsightCard
            icon={TrendingUp}
            iconColor="text-red-600 dark:text-red-400"
            bgColor="bg-red-50 dark:bg-red-900/20"
            title="Highest Spending Category"
            value={insights.highestCategory.name}
            subtitle={`${formatCurrency(insights.highestCategory.total)} across ${insights.highestCategory.count} transactions`}
          />
        )}

        <InsightCard
          icon={PiggyBank}
          iconColor="text-emerald-600 dark:text-emerald-400"
          bgColor="bg-emerald-50 dark:bg-emerald-900/20"
          title="Savings Rate"
          value={`${insights.savingsRate.toFixed(1)}%`}
          subtitle={`Avg saving ${formatCurrency(insights.avgMonthlyIncome - insights.avgMonthlySpending)}/month`}
        />

        <InsightCard
          icon={Calendar}
          iconColor="text-primary-600 dark:text-primary-400"
          bgColor="bg-primary-50 dark:bg-primary-900/20"
          title="Avg Monthly Spending"
          value={formatCurrency(insights.avgMonthlySpending)}
          subtitle={`Income avg: ${formatCurrency(insights.avgMonthlyIncome)}`}
        />

        {insights.monthOverMonth !== null && (
          <InsightCard
            icon={insights.monthOverMonth > 0 ? AlertTriangle : TrendingDown}
            iconColor={
              insights.monthOverMonth > 0
                ? "text-amber-600 dark:text-amber-400"
                : "text-emerald-600 dark:text-emerald-400"
            }
            bgColor={
              insights.monthOverMonth > 0
                ? "bg-amber-50 dark:bg-amber-900/20"
                : "bg-emerald-50 dark:bg-emerald-900/20"
            }
            title="Month-over-Month Spending"
            value={`${insights.monthOverMonth > 0 ? "+" : ""}${insights.monthOverMonth.toFixed(1)}%`}
            subtitle={
              insights.monthOverMonth > 0
                ? "Spending increased from last month"
                : "Spending decreased from last month"
            }
          />
        )}

        {insights.biggestExpense && (
          <InsightCard
            icon={Zap}
            iconColor="text-violet-600 dark:text-violet-400"
            bgColor="bg-violet-50 dark:bg-violet-900/20"
            title="Biggest Single Expense"
            value={formatCurrency(insights.biggestExpense.amount)}
            subtitle={`${insights.biggestExpense.description} (${insights.biggestExpense.category})`}
          />
        )}

        {insights.lowestCategory && (
          <InsightCard
            icon={TrendingDown}
            iconColor="text-cyan-600 dark:text-cyan-400"
            bgColor="bg-cyan-50 dark:bg-cyan-900/20"
            title="Lowest Spending Category"
            value={insights.lowestCategory.name}
            subtitle={`${formatCurrency(insights.lowestCategory.total)} across ${insights.lowestCategory.count} transactions`}
          />
        )}
      </div>

      {/* Monthly Comparison Chart */}
      <div className="card animate-fade-in">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Monthly Income vs Expenses
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={insights.monthlyComparison} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Spending by Category Chart */}
      <div className="card animate-fade-in">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Spending by Category
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={insights.categoryTotals.slice(0, 8)}
              layout="vertical"
              margin={{ left: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
              <XAxis
                type="number"
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={110}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="total" name="Total" radius={[0, 4, 4, 0]}>
                {insights.categoryTotals.slice(0, 8).map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Savings */}
      <div className="card animate-fade-in">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Monthly Savings
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-4 py-2 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  Month
                </th>
                <th className="px-4 py-2 text-right text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  Income
                </th>
                <th className="px-4 py-2 text-right text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  Expenses
                </th>
                <th className="px-4 py-2 text-right text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  Savings
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
              {insights.monthlyComparison.map((m) => (
                <tr key={m.month}>
                  <td className="px-4 py-2.5 text-sm font-medium text-gray-900 dark:text-white">
                    {m.month}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-right text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(m.Income)}
                  </td>
                  <td className="px-4 py-2.5 text-sm text-right text-red-600 dark:text-red-400">
                    {formatCurrency(m.Expenses)}
                  </td>
                  <td
                    className={`px-4 py-2.5 text-sm text-right font-semibold ${
                      m.Savings >= 0
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {formatCurrency(m.Savings)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
