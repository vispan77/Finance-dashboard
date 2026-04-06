# Finance Dashboard

A modern, interactive finance dashboard built with **React, JavaScript, Tailwind CSS, and Recharts**. This is a **100% frontend-only application**

## 🚀 Features

### Core Features
- **📊 Dashboard Overview**: Summary cards showing Total Balance, Income, and Expenses
- **📈 Multiple Charts**:
  - Balance Trend (Area Chart)
  - Spending Breakdown (Donut Chart)
  - Income vs Expenses (Line Chart)
  - Top Categories (Bar Chart)
- **💳 Transactions Management**: Full CRUD operations with search, filter, and sort
- **🔍 Advanced Filtering**: Filter by date range, category, price range, and type
- **📥 Import/Export**: Upload and download transactions in CSV or JSON format
- **🎨 Insights Page**: Detailed statistics and spending analysis
- **👤 Role-Based UI**: Switch between Viewer (read-only) and Admin (full access)
- **🌓 Dark Mode**: Toggle between light and dark themes
- **💾 Local Storage**: All data persists across sessions
- **✨ Animations**: Smooth transitions and micro-interactions
- **📱 Fully Responsive**: Works perfectly on mobile, tablet, and desktop

## 🛠️ Tech Stack

- **React** (with React Router for navigation)
- **JavaScript** (ES6+)
- **Tailwind CSS** (custom styling)
- **Recharts** (data visualization)
- **Context API** (state management)
- **Shadcn UI** (component library)
- **Framer Motion** (animations)
- **Lucide React** (icons)

## 📁 Project Structure

```
/app/frontend/
├── public/              # Static files
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # Shadcn UI components
│   │   ├── Layout.js
│   │   ├── SummaryCards.js
│   │   ├── BalanceTrendChart.js
│   │   ├── SpendingBreakdownChart.js
│   │   ├── IncomeExpenseChart.js
│   │   ├── CategoryBarChart.js
│   │   ├── TransactionsList.js
│   │   ├── AddEditTransactionDialog.js
│   │   ├── InsightsSection.js
│   │   ├── AdvancedFilters.js
│   │   └── ImportData.js
│   ├── pages/          # Page components
│   │   ├── DashboardPage.js
│   │   ├── TransactionsPage.js
│   │   └── InsightsPage.js
│   ├── context/        # React Context
│   │   └── AppContext.js
│   ├── utils/          # Utility functions
│   │   └── mockData.js
│   ├── App.js          # Main app component
│   ├── App.css         # App styles
│   └── index.css       # Global styles
├── package.json
└── tailwind.config.js
```

## 🎨 Design System

### Colors
**Light Theme:**
- Background: `#F7F8F6`
- Surface: `#FFFFFF`
- Primary: `#3E5743`
- Text: `#1A1D1A`
- Income: `#2E7D32`
- Expense: `#C62828`

**Dark Theme:**
- Background: `#111412`
- Surface: `#1A1E1B`
- Primary: `#D4E1C9`
- Text: `#F7F8F6`
- Income: `#4CAF50`
- Expense: `#EF5350`

### Typography
- **Headings**: Manrope (sans-serif)
- **Body**: IBM Plex Sans (sans-serif)

## 🚀 Getting Started

1. **Install Dependencies**
```bash
cd /app/frontend
yarn install
```

2. **Start Development Server**
```bash
yarn start
```

3. **Build for Production**
```bash
yarn build
```

## 📱 Routes

- `/` - Dashboard Overview
- `/transactions` - Transactions Management
- `/insights` - Financial Insights & Statistics

## 🎯 Key Functionalities

### 1. Dashboard
- View financial summary at a glance
- Visualize balance trends over time
- See spending breakdown by category
- Compare income vs expenses monthly
- View top spending categories

### 2. Transactions
- Add, edit, and delete transactions (Admin only)
- Search transactions by keyword
- Filter by type (Income/Expense), date range, category, and price
- Sort by date, amount, or category
- Import transactions from CSV/JSON files
- Export transactions to CSV/JSON files
- View detailed transaction history

### 3. Insights
- View highest spending category
- Compare current month vs previous month
- See average income and expense per transaction
- View total transactions count
- Analyze top spending categories with progress bars
- View detailed statistics

### 4. Role-Based Access
- **Viewer**: Can only view data, no edit/delete capabilities
- **Admin**: Full access to add, edit, and delete transactions

### 5. Data Persistence
- All transactions saved to browser's localStorage
- Theme preference persisted
- User role persisted
- Data survives page refreshes

## 📊 Mock Data

The application generates 50 realistic transactions on first load with:
- Random dates (last 90 days)
- Various categories (Groceries, Rent, Utilities, etc.)
- Random amounts (realistic ranges for each type)
- Mix of income and expenses (30% income, 70% expenses)

## 🎨 Design Features

- **Modern Minimal**: Clean cards with generous spacing
- **Organic & Earthy**: Natural color palette
- **Micro-interactions**: Smooth hover effects and transitions
- **Responsive Grid**: Bento-style layout adapts to screen size
- **Accessible**: WCAG compliant color contrasts
- **Mobile-First**: Optimized for all device sizes

## 📲 Mobile Features

- Hamburger menu for navigation
- Touch-friendly buttons and controls
- Responsive tables with horizontal scroll
- Optimized chart sizes for small screens
- Full-screen mobile menu overlay

## 🔒 Data Privacy

- **100% Client-Side**: No data sent to any server
- **Local Storage Only**: All data stored in browser
- **No Tracking**: No analytics or tracking scripts
- **No Authentication**: No login required

## 🎓 Code Quality

- **Clean Architecture**: Separation of concerns with components, pages, context
- **Reusable Components**: DRY principles applied
- **Type Safety**: PropTypes validation
- **Modern ES6+**: Arrow functions, destructuring, async/await
- **Performance**: Memoized calculations, optimized re-renders

## 📝 License

This is an educational project built for frontend evaluation purposes.

## 🙏 Credits

- **Charts**: Recharts
- **UI Components**: Shadcn UI
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Fonts**: Google Fonts (Manrope, IBM Plex Sans)

---

**Built with ❤️ using React, JavaScript, Tailwind CSS, and Recharts**
**No Backend • No Database • Pure Frontend Only**
