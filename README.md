# FinTrack - Finance Dashboard

A clean and interactive finance dashboard built with React and Tailwind CSS for tracking and understanding financial activity.

## Features

### Dashboard Overview
- **Summary Cards** - Total Balance, Income, Expenses, and Transaction count at a glance
- **Balance Trend Chart** - Area chart showing monthly income vs expenses over time
- **Spending Breakdown** - Donut chart with category-wise expense distribution
- **Recent Transactions** - Quick view of the latest 6 transactions

### Transactions
- Full transaction list with date, description, amount, category, and type
- **Search** - Filter by description or category keywords
- **Filters** - By type (income/expense), category, and date range
- **Sorting** - Sort by date, amount, or category (ascending/descending)
- **Pagination** - 10 transactions per page with page navigation
- **CRUD Operations** - Add, edit, and delete transactions (admin role only)
- **Export** - Download transactions as CSV or JSON

### Insights
- Highest and lowest spending categories
- Monthly income vs expenses comparison (bar chart)
- Spending by category (horizontal bar chart)
- Savings rate calculation
- Month-over-month spending change
- Biggest single expense
- Monthly savings table

### Role-Based UI
- **Admin** - Can add, edit, and delete transactions
- **Viewer** - Read-only access, action buttons are hidden
- Switch roles via the sidebar dropdown for demonstration

### Additional Features
- Dark mode toggle with persistent preference
- Data persistence using localStorage
- Responsive design (mobile, tablet, desktop)
- Collapsible sidebar navigation
- Mobile-friendly slide-out navigation
- Smooth animations and transitions
- Empty state handling
- Form validation

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Tailwind CSS 3 | Utility-first styling |
| Zustand | Lightweight state management |
| Recharts | Data visualization (charts) |
| Lucide React | Icon library |

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd finance-dashboard

# Install dependencies
npm install

# Start the development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  data/
    mockData.js          # Transaction generator and category config
  store/
    useStore.js          # Zustand store (state, actions, computed helpers)
  utils/
    helpers.js           # Formatting, export, and grouping utilities
  components/
    layout/
      Sidebar.js         # Desktop sidebar with nav, role switcher, dark mode
      MobileNav.js       # Mobile slide-out navigation
      Header.js          # Top header with page title and role badge
    SummaryCards.js       # Dashboard metric cards
    BalanceTrendChart.js  # Monthly income/expense area chart
    SpendingBreakdownChart.js  # Category donut chart
    RecentTransactions.js # Latest transactions list
    TransactionModal.js   # Add/edit transaction form modal
  pages/
    Dashboard.js         # Main dashboard page
    Transactions.js      # Transaction list with filters, search, pagination
    Insights.js          # Analytics and insights page
  App.js                 # Root component with layout
  index.js               # Entry point
  index.css              # Tailwind directives and custom styles
```

## Approach

### State Management
Zustand was chosen for its simplicity and minimal boilerplate. A single store handles transactions, role, dark mode, filters, and modal state. Computed helpers (`getFilteredTransactions`, `getSummary`) keep derived data logic centralized.

### Data
Mock data is generated on first load with realistic transactions across 6 months. Data is then persisted in localStorage so edits survive page refreshes.

### Responsive Design
The layout uses a collapsible sidebar on desktop and a slide-out drawer on mobile. All grids and tables adapt to screen size using Tailwind's responsive breakpoints.

### Role-Based UI
The role is stored in state and used to conditionally render admin-only elements (add/edit/delete buttons). No backend auth is needed - it's a frontend simulation for demonstration.

### Design Decisions
- Utility-first CSS with Tailwind for rapid, consistent styling
- Component-based architecture with clear separation of concerns
- Custom reusable CSS classes (`.card`, `.btn-primary`, `.input-field`) for common patterns
- Accessible form controls using `@tailwindcss/forms` plugin
- Dark mode support using Tailwind's `class` strategy
