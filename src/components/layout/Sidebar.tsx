"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  DollarSign,
  Blocks,
  FileBarChart,
  UsersRound,
  Settings,
  ChevronLeft,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mainNavItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Users, label: "Customers", active: false },
  { icon: DollarSign, label: "Revenue", active: false },
];

const workspaceNavItems = [
  { icon: Blocks, label: "Integrations", active: false },
  { icon: FileBarChart, label: "Reports", active: false },
  { icon: UsersRound, label: "Team", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen flex-col bg-gray-900 text-white transition-all duration-300",
          collapsed ? "w-[70px]" : "w-[250px]",
          "max-md:hidden"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-gray-800 px-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600">
            <Activity className="h-5 w-5" />
          </div>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight">Pulse</span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 px-3 py-4">
          {/* Main section */}
          <div className="space-y-1">
            {!collapsed && (
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Main
              </p>
            )}
            {mainNavItems.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  item.active
                    ? "bg-indigo-600/20 text-indigo-400"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>

          {/* Workspace section */}
          <div className="space-y-1">
            {!collapsed && (
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Workspace
              </p>
            )}
            {workspaceNavItems.map((item) => (
              <button
                key={item.label}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  item.active
                    ? "bg-indigo-600/20 text-indigo-400"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>
        </nav>

        {/* Collapse toggle */}
        <div className="border-t border-gray-800 p-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
          >
            <ChevronLeft
              className={cn(
                "h-5 w-5 shrink-0 transition-transform",
                collapsed && "rotate-180"
              )}
            />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Spacer to push content */}
      <div
        className={cn(
          "shrink-0 transition-all duration-300 max-md:hidden",
          collapsed ? "w-[70px]" : "w-[250px]"
        )}
      />
    </>
  );
}
