import { NextRequest, NextResponse } from "next/server";
import { SALES_DATA } from "@/data/salesData";
import { SalesApiResponse, SalesYear } from "@/types/sales";

const VALID_YEARS: SalesYear[] = [2022, 2023, 2024];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const yearParam = Number(searchParams.get("year") ?? "2024");
  const minSalesParam = Number(searchParams.get("minSales") ?? "0");

  const year: SalesYear = VALID_YEARS.includes(yearParam as SalesYear)
    ? (yearParam as SalesYear)
    : 2024;
  const minSales = Number.isFinite(minSalesParam) && minSalesParam > 0 ? minSalesParam : 0;

  const records = SALES_DATA.filter(
    (item) => item.year === year && item.sales >= minSales
  );

  const totalSales = records.reduce((sum, item) => sum + item.sales, 0);
  const totalProfit = records.reduce((sum, item) => sum + item.profit, 0);
  const totalUnits = records.reduce((sum, item) => sum + item.units, 0);
  const monthsIncluded = records.length;
  const averageMonthlySales =
    monthsIncluded > 0 ? Math.round(totalSales / monthsIncluded) : 0;

  const payload: SalesApiResponse = {
    year,
    minSales,
    records,
    summary: {
      totalSales,
      totalProfit,
      totalUnits,
      averageMonthlySales,
      monthsIncluded,
    },
  };

  return NextResponse.json(payload);
}
