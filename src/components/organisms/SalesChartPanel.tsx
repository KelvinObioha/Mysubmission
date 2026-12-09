"use client";

import { Badge } from "@/components/atoms/Badge";
import { Card } from "@/components/atoms/Card";
import { ChartTypeSwitcher } from "@/components/molecules/ChartTypeSwitcher";
import { SalesBarChart } from "@/components/organisms/SalesBarChart";
import { SalesLineChart } from "@/components/organisms/SalesLineChart";
import { SalesPieChart } from "@/components/organisms/SalesPieChart";
import { ChartType, SalesRecord, SalesYear } from "@/types/sales";

interface SalesChartPanelProps {
  year: SalesYear;
  chartType: ChartType;
  onChangeChartType: (type: ChartType) => void;
  records: SalesRecord[];
  loading: boolean;
  error: string | null;
}

export function SalesChartPanel({
  year,
  chartType,
  onChangeChartType,
  records,
  loading,
  error,
}: SalesChartPanelProps) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-lg font-semibold text-slate-900">
            Monthly Sales Overview ({year})
          </h2>
          <Badge tone="indigo">{records.length} months</Badge>
        </div>
        <ChartTypeSwitcher
          chartType={chartType}
          onChangeChartType={onChangeChartType}
        />
      </div>

      {loading ? (
        <div className="flex h-[360px] items-center justify-center text-sm text-slate-500">
          Loading sales data...
        </div>
      ) : error ? (
        <div className="flex h-[360px] items-center justify-center text-sm text-rose-600">
          {error}
        </div>
      ) : records.length === 0 ? (
        <div className="flex h-[360px] items-center justify-center text-sm text-slate-500">
          No months match the current sales threshold. Try lowering the filter.
        </div>
      ) : chartType === "bar" ? (
        <SalesBarChart data={records} />
      ) : chartType === "line" ? (
        <SalesLineChart data={records} />
      ) : (
        <SalesPieChart data={records} />
      )}
    </Card>
  );
}
