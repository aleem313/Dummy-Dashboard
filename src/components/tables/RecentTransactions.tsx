import { cn } from "@/lib/utils";
import { recentTransactions } from "@/data/mockData";

const statusStyles = {
  completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  pending: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  failed: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export default function RecentTransactions() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Latest customer activity</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Customer
              </th>
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Plan
              </th>
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Amount
              </th>
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Status
              </th>
              <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {recentTransactions.map((tx) => (
              <tr key={tx.id} className="group transition-colors hover:bg-gray-50/50 dark:hover:bg-gray-700/30">
                <td className="py-3.5">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {tx.customer}
                    </p>
                    <p className="text-xs text-gray-400">{tx.email}</p>
                  </div>
                </td>
                <td className="py-3.5">
                  <span className="text-sm text-gray-600 dark:text-gray-300">{tx.plan}</span>
                </td>
                <td className="py-3.5">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {tx.amount}
                  </span>
                </td>
                <td className="py-3.5">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
                      statusStyles[tx.status]
                    )}
                  >
                    {tx.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{tx.date}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
