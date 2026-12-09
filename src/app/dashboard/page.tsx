"use client";

import { useEffect, useState } from "react";
import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import {
  ChartType,
  SalesApiResponse,
  SalesRecord,
  SalesSummary,
  SalesYear,
} from "@/types/sales";

const EMPTY_SUMMARY: SalesSummary = {
  totalSales: 0,
  totalProfit: 0,
  totalUnits: 0,
  averageMonthlySales: 0,
  monthsIncluded: 0,
};

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<SalesYear>(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [thresholdInput, setThresholdInput] = useState<string>("");
  const [records, setRecords] = useState<SalesRecord[]>([]);
  const [summary, setSummary] = useState<SalesSummary>(EMPTY_SUMMARY);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchSales() {
      setLoading(true);
      setError(null);
      try {
        const minSales = Number(thresholdInput) > 0 ? Number(thresholdInput) : 0;
        const res = await fetch(
          `/api/sales?year=${selectedYear}&minSales=${minSales}`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(`Failed to fetch sales data (${res.status})`);
        }
        const data: SalesApiResponse = await res.json();
        setRecords(data.records);
        setSummary(data.summary);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Unable to load sales data. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchSales();
    return () => controller.abort();
  }, [selectedYear, thresholdInput]);

  return (
    <DashboardTemplate
      selectedYear={selectedYear}
      onSelectYear={setSelectedYear}
      chartType={chartType}
      onChangeChartType={setChartType}
      thresholdInput={thresholdInput}
      onThresholdChange={setThresholdInput}
      onThresholdClear={() => setThresholdInput("")}
      records={records}
      summary={summary}
      loading={loading}
      error={error}
    />
  );
}
