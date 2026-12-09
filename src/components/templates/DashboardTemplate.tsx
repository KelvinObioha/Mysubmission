"use client";

import { StatCard } from "@/components/molecules/StatCard";
import { DashboardHeader } from "@/components/organisms/DashboardHeader";
import { SalesChartPanel } from "@/components/organisms/SalesChartPanel";
import { ChartType, SalesRecord, SalesSummary, SalesYear } from "@/types/sales";

interface DashboardTemplateProps {
  selectedYear: SalesYear;
  onSelectYear: (year: SalesYear) => void;
  chartType: ChartType;
  onChangeChartType: (type: ChartType) => void;
  thresholdInput: string;
  onThresholdChange: (value: string) => void;
  onThresholdClear: () => void;
  records: SalesRecord[];
  summary: SalesSummary;
  loading: boolean;
  error: string | null;
}

export function DashboardTemplate({
  selectedYear,
  onSelectYear,
  chartType,
  onChangeChartType,
  thresholdInput,
  onThresholdChange,
  onThresholdClear,
  records,
  summary,
  loading,
  error,
}: DashboardTemplateProps) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <DashboardHeader
          selectedYear={selectedYear}
          onSelectYear={onSelectYear}
          thresholdInput={thresholdInput}
          onThresholdChange={onThresholdChange}
          onThresholdClear={onThresholdClear}
        />

        <section
          aria-label="Key sales metrics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <StatCard
            label="Total Sales"
            value={`$${summary.totalSales.toLocaleString()}`}
            helper={`${summary.monthsIncluded} months matching`}
          />
          <StatCard
            label="Total Profit"
            value={`$${summary.totalProfit.toLocaleString()}`}
            helper="Net margin across filtered months"
          />
          <StatCard
            label="Units Sold"
            value={summary.totalUnits.toLocaleString()}
            helper={`Year ${selectedYear}`}
          />
          <StatCard
            label="Avg Monthly Sales"
            value={`$${summary.averageMonthlySales.toLocaleString()}`}
            helper="Per matching month"
          />
        </section>

        <SalesChartPanel
          year={selectedYear}
          chartType={chartType}
          onChangeChartType={onChangeChartType}
          records={records}
          loading={loading}
          error={error}
        />
      </div>
    </main>
  );
}
