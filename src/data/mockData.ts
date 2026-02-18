export const statsData = [
  {
    title: "Total Revenue",
    value: "$48,352",
    change: 12.5,
    icon: "DollarSign" as const,
  },
  {
    title: "Subscriptions",
    value: "2,431",
    change: 8.2,
    icon: "Users" as const,
  },
  {
    title: "Active Users",
    value: "18,249",
    change: 5.1,
    icon: "Activity" as const,
  },
  {
    title: "Churn Rate",
    value: "2.4%",
    change: -0.8,
    icon: "TrendingDown" as const,
  },
];

export const revenueData = [
  { month: "Jan", revenue: 18500, target: 20000 },
  { month: "Feb", revenue: 22300, target: 21000 },
  { month: "Mar", revenue: 19800, target: 22000 },
  { month: "Apr", revenue: 25400, target: 23000 },
  { month: "May", revenue: 28100, target: 24000 },
  { month: "Jun", revenue: 26700, target: 25000 },
  { month: "Jul", revenue: 31200, target: 26000 },
  { month: "Aug", revenue: 29800, target: 27000 },
  { month: "Sep", revenue: 34500, target: 28000 },
  { month: "Oct", revenue: 37200, target: 30000 },
  { month: "Nov", revenue: 41800, target: 32000 },
  { month: "Dec", revenue: 48352, target: 35000 },
];

export const userGrowthData = [
  { month: "Jan", newUsers: 1200, returning: 3400 },
  { month: "Feb", newUsers: 1400, returning: 3600 },
  { month: "Mar", newUsers: 1100, returning: 3800 },
  { month: "Apr", newUsers: 1600, returning: 4000 },
  { month: "May", newUsers: 1800, returning: 4200 },
  { month: "Jun", newUsers: 1500, returning: 4100 },
  { month: "Jul", newUsers: 2000, returning: 4500 },
  { month: "Aug", newUsers: 1900, returning: 4700 },
  { month: "Sep", newUsers: 2200, returning: 4900 },
  { month: "Oct", newUsers: 2400, returning: 5100 },
  { month: "Nov", newUsers: 2600, returning: 5400 },
  { month: "Dec", newUsers: 2800, returning: 5600 },
];

export const planDistributionData = [
  { name: "Free", value: 4200, color: "#94a3b8" },
  { name: "Starter", value: 3100, color: "#60a5fa" },
  { name: "Pro", value: 2800, color: "#6366f1" },
  { name: "Enterprise", value: 1150, color: "#8b5cf6" },
];

export const recentTransactions = [
  {
    id: 1,
    customer: "Sarah Johnson",
    email: "sarah@example.com",
    amount: "$249.00",
    status: "completed" as const,
    date: "Feb 18, 2026",
    plan: "Pro",
  },
  {
    id: 2,
    customer: "Michael Chen",
    email: "michael@example.com",
    amount: "$499.00",
    status: "completed" as const,
    date: "Feb 17, 2026",
    plan: "Enterprise",
  },
  {
    id: 3,
    customer: "Emma Wilson",
    email: "emma@example.com",
    amount: "$29.00",
    status: "pending" as const,
    date: "Feb 17, 2026",
    plan: "Starter",
  },
  {
    id: 4,
    customer: "James Rodriguez",
    email: "james@example.com",
    amount: "$249.00",
    status: "completed" as const,
    date: "Feb 16, 2026",
    plan: "Pro",
  },
  {
    id: 5,
    customer: "Lisa Park",
    email: "lisa@example.com",
    amount: "$29.00",
    status: "failed" as const,
    date: "Feb 16, 2026",
    plan: "Starter",
  },
  {
    id: 6,
    customer: "David Kim",
    email: "david@example.com",
    amount: "$499.00",
    status: "completed" as const,
    date: "Feb 15, 2026",
    plan: "Enterprise",
  },
  {
    id: 7,
    customer: "Anna Martinez",
    email: "anna@example.com",
    amount: "$0.00",
    status: "completed" as const,
    date: "Feb 15, 2026",
    plan: "Free",
  },
];
