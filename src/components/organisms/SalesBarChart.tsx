"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SalesRecord } from "@/types/sales";

interface SalesBarChartProps {
  data: SalesRecord[];
}

export function SalesBarChart({ data }: SalesBarChartProps) {
  return (
    <div className="h-[360px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
          <YAxis
            stroke="#64748b"
            fontSize={12}
            tickFormatter={(v) => `$${(Number(v) / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(value) => `$${Number(value).toLocaleString()}`}
            contentStyle={{
              borderRadius: "8px",
              borderColor: "#e2e8f0",
            }}
          />
          <Legend />
          <Bar dataKey="sales" name="Sales ($)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          <Bar dataKey="profit" name="Profit ($)" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
