export type SalesYear = 2022 | 2023 | 2024;

export type ChartType = "bar" | "line" | "pie";

export interface SalesRecord {
  month: string;
  year: SalesYear;
  sales: number;
  profit: number;
  units: number;
  category: "Electronics" | "Furniture" | "Office Supplies";
}

export interface SalesSummary {
  totalSales: number;
  totalProfit: number;
  totalUnits: number;
  averageMonthlySales: number;
  monthsIncluded: number;
}

export interface SalesApiResponse {
  year: SalesYear;
  minSales: number;
  records: SalesRecord[];
  summary: SalesSummary;
}
