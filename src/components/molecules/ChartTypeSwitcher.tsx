"use client";

import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { ChartType } from "@/types/sales";

interface ChartTypeSwitcherProps {
  chartType: ChartType;
  onChangeChartType: (type: ChartType) => void;
}

const OPTIONS: { type: ChartType; label: string; icon: typeof BarChart3 }[] = [
  { type: "bar", label: "Bar", icon: BarChart3 },
  { type: "line", label: "Line", icon: LineChartIcon },
  { type: "pie", label: "Pie", icon: PieChartIcon },
];

export function ChartTypeSwitcher({
  chartType,
  onChangeChartType,
}: ChartTypeSwitcherProps) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Chart type">
      {OPTIONS.map(({ type, label, icon: Icon }) => (
        <Button
          key={type}
          active={chartType === type}
          onClick={() => onChangeChartType(type)}
        >
          <Icon className="h-4 w-4" />
          <span>{label}</span>
        </Button>
      ))}
    </div>
  );
}
