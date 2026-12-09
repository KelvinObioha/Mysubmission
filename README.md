# Retail Sales Dashboard (Next.js 15 + Atomic Design)

A modern sales analytics dashboard built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**, structured using **Atomic Design** principles. It visualizes monthly retail sales for **2022, 2023, and 2024** (inspired by Kaggle retail/superstore datasets).

## What Was Built

- **Atomic Design Architecture** (`src/components/`):
  - **Atoms**: `Button`, `Input`, `Card`, `Badge`
  - **Molecules**: `YearSelector`, `ChartTypeSwitcher`, `ThresholdFilter`, `StatCard`
  - **Organisms**: `SalesBarChart`, `SalesLineChart`, `SalesPieChart`, `SalesChartPanel`, `DashboardHeader`
  - **Templates**: `DashboardTemplate`
- **API Integration** (`src/app/api/sales/route.ts`):
  - `GET /api/sales?year=2024&minSales=50000` filters monthly records by year and minimum sales threshold and returns aggregated KPIs.
- **Multiple Chart Types (Recharts)**:
  - Switch seamlessly between **Bar**, **Line**, and **Pie** charts.
- **Custom Sales Threshold Filter**:
  - Enter any minimum sales amount to dynamically filter months and recalculate KPIs.
- **Dedicated Dashboard Route**:
  - Available at `/dashboard` (with `/` redirecting to `/dashboard`).

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open in your browser**:
   Navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Available Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production application
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
