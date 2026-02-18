import StatCard from "@/components/cards/StatCard";
import RevenueChart from "@/components/charts/RevenueChart";
import UserGrowthChart from "@/components/charts/UserGrowthChart";
import PlanDistribution from "@/components/charts/PlanDistribution";
import RecentTransactions from "@/components/tables/RecentTransactions";
import { statsData } from "@/data/mockData";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back, Jenna</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Here&apos;s your business overview for February 2026
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsData.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RevenueChart />
        <UserGrowthChart />
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentTransactions />
        </div>
        <PlanDistribution />
      </div>
    </div>
  );
}
