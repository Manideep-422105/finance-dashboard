const CATEGORIES = {
  income: ["Salary", "Freelance", "Investments", "Refunds", "Gifts"],
  expense: [
    "Food & Dining",
    "Transportation",
    "Shopping",
    "Entertainment",
    "Bills & Utilities",
    "Healthcare",
    "Education",
    "Travel",
    "Groceries",
    "Subscriptions",
  ],
};

const CATEGORY_COLORS = {
  "Food & Dining": "#f97316",
  Transportation: "#8b5cf6",
  Shopping: "#ec4899",
  Entertainment: "#06b6d4",
  "Bills & Utilities": "#eab308",
  Healthcare: "#ef4444",
  Education: "#3b82f6",
  Travel: "#14b8a6",
  Groceries: "#84cc16",
  Subscriptions: "#a855f7",
  Salary: "#10b981",
  Freelance: "#22d3ee",
  Investments: "#6366f1",
  Refunds: "#f59e0b",
  Gifts: "#d946ef",
};

function generateId() {
  return Math.random().toString(36).substring(2, 11);
}

function randomBetween(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateTransactions() {
  const transactions = [];
  const now = new Date(2026, 3, 1); // April 1, 2026

  for (let i = 0; i < 6; i++) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const daysInMonth = new Date(
      monthDate.getFullYear(),
      monthDate.getMonth() + 1,
      0
    ).getDate();

    // 1-2 income entries per month
    const incomeCount = Math.floor(Math.random() * 2) + 1;
    for (let j = 0; j < incomeCount; j++) {
      const day = Math.floor(Math.random() * daysInMonth) + 1;
      const category = pickRandom(CATEGORIES.income);
      const amount =
        category === "Salary"
          ? randomBetween(4500, 6000)
          : randomBetween(200, 2000);

      transactions.push({
        id: generateId(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), day)
          .toISOString()
          .split("T")[0],
        description: getDescription(category, "income"),
        amount,
        category,
        type: "income",
      });
    }

    // 8-15 expense entries per month
    const expenseCount = Math.floor(Math.random() * 8) + 8;
    for (let j = 0; j < expenseCount; j++) {
      const day = Math.floor(Math.random() * daysInMonth) + 1;
      const category = pickRandom(CATEGORIES.expense);

      transactions.push({
        id: generateId(),
        date: new Date(monthDate.getFullYear(), monthDate.getMonth(), day)
          .toISOString()
          .split("T")[0],
        description: getDescription(category, "expense"),
        amount: getAmountForCategory(category),
        category,
        type: "expense",
      });
    }
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function getAmountForCategory(category) {
  const ranges = {
    "Food & Dining": [10, 75],
    Transportation: [5, 60],
    Shopping: [20, 300],
    Entertainment: [10, 100],
    "Bills & Utilities": [50, 250],
    Healthcare: [20, 500],
    Education: [30, 200],
    Travel: [100, 800],
    Groceries: [30, 150],
    Subscriptions: [8, 30],
  };
  const [min, max] = ranges[category] || [10, 100];
  return randomBetween(min, max);
}

function getDescription(category, type) {
  const descriptions = {
    Salary: [
      "Monthly salary",
      "Bi-weekly paycheck",
      "Salary deposit",
      "Pay period",
    ],
    Freelance: [
      "Web design project",
      "Consulting fee",
      "Content writing",
      "Logo design",
    ],
    Investments: [
      "Stock dividend",
      "Mutual fund return",
      "Bond interest",
      "ETF dividend",
    ],
    Refunds: [
      "Product return",
      "Service refund",
      "Cashback reward",
      "Overcharge refund",
    ],
    Gifts: ["Birthday gift", "Holiday bonus", "Cash gift", "Reward points"],
    "Food & Dining": [
      "Lunch at cafe",
      "Dinner out",
      "Coffee shop",
      "Restaurant bill",
      "Takeout order",
    ],
    Transportation: [
      "Gas station",
      "Uber ride",
      "Bus pass",
      "Parking fee",
      "Metro card",
    ],
    Shopping: [
      "Amazon purchase",
      "Clothing store",
      "Electronics",
      "Home decor",
      "Online order",
    ],
    Entertainment: [
      "Movie tickets",
      "Streaming service",
      "Concert tickets",
      "Game purchase",
      "Book store",
    ],
    "Bills & Utilities": [
      "Electric bill",
      "Internet bill",
      "Water bill",
      "Phone bill",
      "Gas bill",
    ],
    Healthcare: [
      "Doctor visit",
      "Pharmacy",
      "Dental checkup",
      "Lab tests",
      "Health insurance",
    ],
    Education: [
      "Online course",
      "Textbooks",
      "Workshop fee",
      "Certification exam",
      "Tutorial subscription",
    ],
    Travel: [
      "Flight booking",
      "Hotel stay",
      "Car rental",
      "Travel insurance",
      "Luggage fee",
    ],
    Groceries: [
      "Weekly groceries",
      "Fresh produce",
      "Supermarket run",
      "Organic market",
      "Pantry restock",
    ],
    Subscriptions: [
      "Netflix",
      "Spotify",
      "Cloud storage",
      "News subscription",
      "Gym membership",
    ],
  };
  return pickRandom(descriptions[category] || ["Transaction"]);
}

export { CATEGORIES, CATEGORY_COLORS, generateTransactions, generateId };
