import { create } from "zustand";
import { generateTransactions, generateId } from "../data/mockData";

const STORAGE_KEY = "finance-dashboard-state";

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
  }
  return null;
}

function saveToStorage(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        activePage: state.activePage,
      })
    );
  } catch {
  }
}

const stored = loadFromStorage();

const useStore = create((set, get) => ({
  transactions: stored?.transactions || generateTransactions(),
  role: stored?.role || "admin",
  darkMode: stored?.darkMode ?? false,
  filters: {
    search: "",
    type: "all",
    category: "all",
    dateFrom: "",
    dateTo: "",
    sortBy: "date",
    sortOrder: "desc",
  },

  activePage: stored?.activePage || "dashboard",

  editingTransaction: null,
  isModalOpen: false,


  setRole: (role) => {
    set({ role });
    saveToStorage({ ...get(), role });
  },

  toggleDarkMode: () => {
    const darkMode = !get().darkMode;
    set({ darkMode });
    saveToStorage({ ...get(), darkMode });
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  },

  setActivePage: (page) => {
    set({ activePage: page });
    saveToStorage({ ...get(), activePage: page });
  },

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  resetFilters: () =>
    set({
      filters: {
        search: "",
        type: "all",
        category: "all",
        dateFrom: "",
        dateTo: "",
        sortBy: "date",
        sortOrder: "desc",
      },
    }),

  addTransaction: (transaction) => {
    const newTransaction = { ...transaction, id: generateId() };
    set((state) => {
      const transactions = [newTransaction, ...state.transactions];
      saveToStorage({ ...get(), transactions });
      return { transactions };
    });
  },

  updateTransaction: (id, updates) => {
    set((state) => {
      const transactions = state.transactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      );
      saveToStorage({ ...get(), transactions });
      return { transactions };
    });
  },

  deleteTransaction: (id) => {
    set((state) => {
      const transactions = state.transactions.filter((t) => t.id !== id);
      saveToStorage({ ...get(), transactions });
      return { transactions };
    });
  },

  openModal: (transaction = null) =>
    set({ isModalOpen: true, editingTransaction: transaction }),

  closeModal: () => set({ isModalOpen: false, editingTransaction: null }),

  getFilteredTransactions: () => {
    const { transactions, filters } = get();
    let result = [...transactions];

    if (filters.search) {
      const term = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(term) ||
          t.category.toLowerCase().includes(term)
      );
    }

    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }

    if (filters.dateFrom) {
      result = result.filter((t) => t.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      result = result.filter((t) => t.date <= filters.dateTo);
    }

    result.sort((a, b) => {
      let cmp = 0;
      switch (filters.sortBy) {
        case "date":
          cmp = new Date(a.date) - new Date(b.date);
          break;
        case "amount":
          cmp = a.amount - b.amount;
          break;
        case "category":
          cmp = a.category.localeCompare(b.category);
          break;
        default:
          cmp = new Date(a.date) - new Date(b.date);
      }
      return filters.sortOrder === "desc" ? -cmp : cmp;
    });

    return result;
  },

  getSummary: () => {
    const { transactions } = get();
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalBalance: totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      transactionCount: transactions.length,
    };
  },
}));

if (stored?.darkMode) {
  document.documentElement.classList.add("dark");
}

export default useStore;
