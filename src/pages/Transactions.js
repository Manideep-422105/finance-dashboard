import React, { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Plus,
  ArrowUpDown,
  Pencil,
  Trash2,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import useStore from "../store/useStore";
import { CATEGORIES } from "../data/mockData";
import { formatCurrency, formatDate, exportToCSV, exportToJSON } from "../utils/helpers";

const PAGE_SIZE = 10;

export default function Transactions() {
  const role = useStore((s) => s.role);
  const filters = useStore((s) => s.filters);
  const transactions = useStore((s) => s.transactions);
  const setFilters = useStore((s) => s.setFilters);
  const resetFilters = useStore((s) => s.resetFilters);
  const getFilteredTransactions = useStore((s) => s.getFilteredTransactions);
  const openModal = useStore((s) => s.openModal);
  const deleteTransaction = useStore((s) => s.deleteTransaction);

  const [showFilters, setShowFilters] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = getFilteredTransactions();
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const allCategories = [...CATEGORIES.income, ...CATEGORIES.expense];

  function handleSort(field) {
    if (filters.sortBy === field) {
      setFilters({ sortOrder: filters.sortOrder === "asc" ? "desc" : "asc" });
    } else {
      setFilters({ sortBy: field, sortOrder: "desc" });
    }
  }

  const isAdmin = role === "admin";
  const hasActiveFilters =
    filters.search || filters.type !== "all" || filters.category !== "all" || filters.dateFrom || filters.dateTo;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => {
              setFilters({ search: e.target.value });
              setPage(1);
            }}
            className="input-field pl-9"
          />
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary flex items-center gap-2 ${
              hasActiveFilters ? "ring-2 ring-primary-500" : ""
            }`}
          >
            <SlidersHorizontal size={16} />
            <span className="hidden sm:inline">Filters</span>
          </button>

          {/* Export */}
          <div className="relative">
            <button
              onClick={() => setShowExport(!showExport)}
              className="btn-secondary flex items-center gap-2"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export</span>
            </button>
            {showExport && (
              <div className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10 animate-fade-in">
                <button
                  onClick={() => {
                    exportToCSV(filtered);
                    setShowExport(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg"
                >
                  Export as CSV
                </button>
                <button
                  onClick={() => {
                    exportToJSON(filtered);
                    setShowExport(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b-lg"
                >
                  Export as JSON
                </button>
              </div>
            )}
          </div>

          {/* Add button (admin only) */}
          {isAdmin && (
            <button
              onClick={() => openModal()}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="card animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => {
                  setFilters({ type: e.target.value });
                  setPage(1);
                }}
                className="input-field"
              >
                <option value="all">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => {
                  setFilters({ category: e.target.value });
                  setPage(1);
                }}
                className="input-field"
              >
                <option value="all">All categories</option>
                {allCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                From
              </label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => {
                  setFilters({ dateFrom: e.target.value });
                  setPage(1);
                }}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                To
              </label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => {
                  setFilters({ dateTo: e.target.value });
                  setPage(1);
                }}
                className="input-field"
              />
            </div>
          </div>
          {hasActiveFilters && (
            <button
              onClick={() => {
                resetFilters();
                setPage(1);
              }}
              className="mt-3 text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1"
            >
              <X size={14} />
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Results info */}
      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <span>
          {filtered.length} transaction{filtered.length !== 1 ? "s" : ""} found
        </span>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                {[
                  { key: "date", label: "Date" },
                  { key: null, label: "Description" },
                  { key: "category", label: "Category" },
                  { key: "amount", label: "Amount" },
                  ...(isAdmin ? [{ key: null, label: "" }] : []),
                ].map((col, i) => (
                  <th
                    key={i}
                    className={`px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400 ${
                      col.key ? "cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none" : ""
                    }`}
                    onClick={() => col.key && handleSort(col.key)}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {col.key && filters.sortBy === col.key && (
                        <ArrowUpDown size={12} className="text-primary-500" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
              {paginated.length === 0 ? (
                <tr>
                  <td
                    colSpan={isAdmin ? 5 : 4}
                    className="px-4 py-12 text-center text-gray-400 dark:text-gray-500"
                  >
                    {hasActiveFilters
                      ? "No transactions match your filters"
                      : "No transactions yet"}
                  </td>
                </tr>
              ) : (
                paginated.map((t) => (
                  <tr
                    key={t.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                      {formatDate(t.date)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div
                          className={`p-1 rounded ${
                            t.type === "income"
                              ? "bg-emerald-50 dark:bg-emerald-900/20"
                              : "bg-red-50 dark:bg-red-900/20"
                          }`}
                        >
                          {t.type === "income" ? (
                            <ArrowUpRight
                              size={14}
                              className="text-emerald-600 dark:text-emerald-400"
                            />
                          ) : (
                            <ArrowDownRight
                              size={14}
                              className="text-red-600 dark:text-red-400"
                            />
                          )}
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {t.description}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`${
                          t.type === "income" ? "badge-income" : "badge-expense"
                        }`}
                      >
                        {t.category}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3 text-sm font-semibold whitespace-nowrap ${
                        t.type === "income"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      {t.type === "income" ? "+" : "-"}
                      {formatCurrency(t.amount)}
                    </td>
                    {isAdmin && (
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openModal(t)}
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            title="Edit"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm("Delete this transaction?")) {
                                deleteTransaction(t.id);
                              }
                            }}
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-gray-700">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed text-gray-600 dark:text-gray-400"
              >
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`w-8 h-8 rounded-lg text-sm ${
                      page === pageNum
                        ? "bg-primary-600 text-white"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed text-gray-600 dark:text-gray-400"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
