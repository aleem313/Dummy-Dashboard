"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { userGrowthData } from "@/data/mockData";

export default function UserGrowthChart() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">User Growth</h3>
        <p className="text-sm text-gray-500">Monthly active users by type</p>
      </div>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={userGrowthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              formatter={(value) => [Number(value).toLocaleString(), undefined]}
            />
            <Legend />
            <Bar
              dataKey="returning"
              fill="#6366f1"
              radius={[0, 0, 4, 4]}
              name="Returning"
              stackId="users"
            />
            <Bar
              dataKey="newUsers"
              fill="#a5b4fc"
              radius={[4, 4, 0, 0]}
              name="New Users"
              stackId="users"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
