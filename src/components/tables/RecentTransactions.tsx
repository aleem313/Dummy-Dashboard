import { cn } from "@/lib/utils";
import { recentTransactions } from "@/data/mockData";

const statusStyles = {
  completed: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  failed: "bg-red-50 text-red-700",
};

export default function RecentTransactions() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Recent Transactions
        </h3>
        <p className="text-sm text-gray-500">Latest customer activity</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Customer
              </th>
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Plan
              </th>
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Amount
              </th>
              <th className="pb-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="pb-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {recentTransactions.map((tx) => (
              <tr key={tx.id} className="group transition-colors hover:bg-gray-50/50">
                <td className="py-3.5">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {tx.customer}
                    </p>
                    <p className="text-xs text-gray-400">{tx.email}</p>
                  </div>
                </td>
                <td className="py-3.5">
                  <span className="text-sm text-gray-600">{tx.plan}</span>
                </td>
                <td className="py-3.5">
                  <span className="text-sm font-medium text-gray-900">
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
                  <span className="text-sm text-gray-500">{tx.date}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
