"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { SalesRecord } from "@/types/sales";

interface SalesPieChartProps {
  data: SalesRecord[];
}

const COLORS = [
  "#4f46e5",
  "#6366f1",
  "#818cf8",
  "#10b981",
  "#34d399",
  "#0ea5e9",
  "#38bdf8",
  "#f59e0b",
  "#fbbf24",
  "#ec4899",
  "#f43f5e",
  "#8b5cf6",
];

export function SalesPieChart({ data }: SalesPieChartProps) {
  return (
    <div className="h-[360px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="sales"
            nameKey="month"
            cx="50%"
            cy="50%"
            outerRadius={125}
            label={({ name, percent }) =>
              `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell key={entry.month} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `$${Number(value).toLocaleString()}`}
            contentStyle={{
              borderRadius: "8px",
              borderColor: "#e2e8f0",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
