export const statsData = [
  {
    title: "MRR",
    value: "$84,231",
    change: 12.5,
    icon: "CreditCard" as const,
  },
  {
    title: "Active Users",
    value: "14,208",
    change: 6.3,
    icon: "Users" as const,
  },
  {
    title: "New Signups",
    value: "1,847",
    change: 22.4,
    icon: "Activity" as const,
  },
  {
    title: "Churn Rate",
    value: "3.2%",
    change: -0.4,
    icon: "TrendingDown" as const,
  },
];

export const revenueData = [
  { month: "Sep", revenue: 4200, target: 5000 },
  { month: "Oct", revenue: 5800, target: 10000 },
  { month: "Nov", revenue: 18400, target: 20000 },
  { month: "Dec", revenue: 42100, target: 40000 },
  { month: "Jan", revenue: 64700, target: 60000 },
  { month: "Feb", revenue: 84231, target: 80000 },
];

export const userGrowthData = [
  { month: "Sep", newUsers: 120, returning: 80 },
  { month: "Oct", newUsers: 180, returning: 250 },
  { month: "Nov", newUsers: 540, returning: 1200 },
  { month: "Dec", newUsers: 1100, returning: 4800 },
  { month: "Jan", newUsers: 1520, returning: 7600 },
  { month: "Feb", newUsers: 1847, returning: 9820 },
];

export const planDistributionData = [
  { name: "Free", value: 8420, color: "#94a3b8" },
  { name: "Starter", value: 3150, color: "#60a5fa" },
  { name: "Growth", value: 1890, color: "#6366f1" },
  { name: "Business", value: 748, color: "#8b5cf6" },
];

export const recentTransactions = [
  {
    id: 1,
    customer: "Priya Sharma",
    email: "priya@luminatech.io",
    amount: "$199.00",
    status: "completed" as const,
    date: "Feb 18, 2026",
    plan: "Business",
  },
  {
    id: 2,
    customer: "Marcus Thompson",
    email: "marcus@vantagepoint.co",
    amount: "$79.00",
    status: "completed" as const,
    date: "Feb 17, 2026",
    plan: "Growth",
  },
  {
    id: 3,
    customer: "Elena Voronova",
    email: "elena@stackforge.dev",
    amount: "$29.00",
    status: "pending" as const,
    date: "Feb 16, 2026",
    plan: "Starter",
  },
  {
    id: 4,
    customer: "Jordan Okafor",
    email: "jordan@beaconhq.com",
    amount: "$199.00",
    status: "completed" as const,
    date: "Feb 14, 2026",
    plan: "Business",
  },
  {
    id: 5,
    customer: "Mei-Lin Wu",
    email: "meilin@novastream.io",
    amount: "$0.00",
    status: "completed" as const,
    date: "Feb 13, 2026",
    plan: "Free",
  },
  {
    id: 6,
    customer: "Carlos Gutierrez",
    email: "carlos@ridgelineapp.co",
    amount: "$79.00",
    status: "failed" as const,
    date: "Feb 11, 2026",
    plan: "Growth",
  },
  {
    id: 7,
    customer: "Aisha Patel",
    email: "aisha@clearlinkdata.com",
    amount: "$29.00",
    status: "completed" as const,
    date: "Feb 9, 2026",
    plan: "Starter",
  },
  {
    id: 8,
    customer: "Tobias Engström",
    email: "tobias@meridianops.se",
    amount: "$199.00",
    status: "completed" as const,
    date: "Feb 7, 2026",
    plan: "Business",
  },
];
