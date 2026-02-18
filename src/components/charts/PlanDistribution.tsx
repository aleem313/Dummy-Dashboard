"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { planDistributionData } from "@/data/mockData";
import { useTheme } from "next-themes";

export default function PlanDistribution() {
  const total = planDistributionData.reduce((sum, item) => sum + item.value, 0);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const tooltipBg = isDark ? "#1e293b" : "#fff";
  const tooltipBorder = isDark ? "#334155" : "#e2e8f0";

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Plan Distribution
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Active subscriptions by tier</p>
      </div>
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={planDistributionData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              strokeWidth={0}
            >
              {planDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              itemStyle={{ color: isDark ? "#e2e8f0" : undefined }}
              formatter={(value) => [
                Number(value).toLocaleString(),
                undefined,
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className="mt-2 grid grid-cols-2 gap-3">
        {planDistributionData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.name}</p>
              <p className="text-xs text-gray-400">
                {((item.value / total) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
