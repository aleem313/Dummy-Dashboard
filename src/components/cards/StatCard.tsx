import {
  DollarSign,
  CreditCard,
  Users,
  Activity,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  DollarSign,
  CreditCard,
  Users,
  Activity,
  TrendingDown,
};

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: string;
}

export default function StatCard({ title, value, change, icon }: StatCardProps) {
  const Icon = iconMap[icon] || Activity;
  const isPositive = change >= 0;
  // For churn rate, a negative change is actually good
  const isGood = icon === "TrendingDown" ? !isPositive : isPositive;

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            isGood
              ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
              : "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400"
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
      <div className="mt-2 flex items-center gap-1">
        {isGood ? (
          <TrendingUp className="h-4 w-4 text-emerald-500" />
        ) : (
          <TrendingDown className="h-4 w-4 text-red-500" />
        )}
        <span
          className={cn(
            "text-sm font-medium",
            isGood ? "text-emerald-500" : "text-red-500"
          )}
        >
          {isPositive ? "+" : ""}
          {change}%
        </span>
        <span className="text-sm text-gray-400">from last month</span>
      </div>
    </div>
  );
}
