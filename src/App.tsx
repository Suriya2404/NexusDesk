
import { useState } from "react";
import Tickets from "./pages/Tickets";
import Employees from "./pages/Employees";
import Analytics from "./pages/Analytics";

import {
  LayoutDashboard,
  Ticket,
  Users,
  BarChart3,
  Settings,
  Headphones,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreHorizontal,
  ChevronDown,
  Menu,
} from "lucide-react";

const stats = [
  {
    title: "Total Tickets",
    value: "1,284",
    change: "+12.8%",
    positive: true,
    icon: Ticket,
    color: "blue",
  },
  {
    title: "Open Tickets",
    value: "248",
    change: "+5.2%",
    positive: false,
    icon: AlertCircle,
    color: "orange",
  },
  {
    title: "Resolved Tickets",
    value: "936",
    change: "+18.4%",
    positive: true,
    icon: CheckCircle2,
    color: "green",
  },
  {
    title: "Avg. Resolution",
    value: "4.2 hrs",
    change: "-8.6%",
    positive: true,
    icon: Clock,
    color: "purple",
  },
];

const tickets = [
  {
    id: "TK-1048",
    title: "Laptop not connecting to VPN",
    user: "Olivia Rhye",
    department: "Engineering",
    priority: "High",
    status: "In Progress",
    color: "orange",
    initials: "OR",
  },
  {
    id: "TK-1047",
    title: "Email server access issue",
    user: "Phoenix Baker",
    department: "Marketing",
    priority: "Critical",
    status: "Open",
    color: "red",
    initials: "PB",
  },
  {
    id: "TK-1046",
    title: "Software installation request",
    user: "Lana Steiner",
    department: "Finance",
    priority: "Medium",
    status: "Resolved",
    color: "blue",
    initials: "LS",
  },
  {
    id: "TK-1045",
    title: "Monitor display flickering",
    user: "Demi Wilkinson",
    department: "Design",
    priority: "Low",
    status: "Open",
    color: "green",
    initials: "DW",
  },
  {
    id: "TK-1044",
    title: "Unable to access shared drive",
    user: "Candice Wu",
    department: "Operations",
    priority: "High",
    status: "In Progress",
    color: "orange",
    initials: "CW",
  },
];

const navigation = [
  {
    label: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "All Tickets", icon: Ticket, count: "12" },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { name: "Employees", icon: Users },
      { name: "Analytics", icon: BarChart3 },
    ],
  },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const colors: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800">

      {/* SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] flex-col bg-[#111c36] text-white lg:flex">

        <div className="flex h-[82px] items-center gap-3 border-b border-white/10 px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
            <Headphones size={23} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight">
              NexusDesk
            </h1>
            <p className="text-[10px] tracking-[2px] text-slate-400">
              IT OPERATIONS
            </p>
          </div>
        </div>

        <div className="flex-1 px-4 py-7">
          {navigation.map((group) => (
            <div className="mb-9" key={group.label}>

              <p className="mb-4 px-3 text-[10px] font-bold tracking-[1.7px] text-slate-500">
                {group.label}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => setActivePage(item.name)}
                    className={`mb-2 flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                      activePage === item.name
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={19} />
                      {item.name}
                    </span>

                    {item.count && (
                      <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* BOTTOM SIDEBAR */}
        <div className="border-t border-white/10 p-4">

          <button
            onClick={() => setActivePage("Settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
              activePage === "Settings"
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-sm font-bold">
              JD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                James Dean
              </p>
              <p className="text-xs text-slate-400">
                Administrator
              </p>
            </div>

            <ChevronDown size={16} className="text-slate-400" />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[250px]">

        {/* HEADER */}
        <header className="sticky top-0 z-10 flex h-[82px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-9">

          <div className="flex items-center gap-3">
            <button className="rounded-lg p-2 hover:bg-slate-100 lg:hidden">
              <Menu size={21} />
            </button>

            <div>
              <p className="text-xs text-slate-400">
                Pages / {activePage}
              </p>

              <h2 className="mt-1 text-lg font-bold text-slate-800">
                {activePage}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 md:gap-5">

            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
              <Search size={17} className="text-slate-400" />
              <input
                className="w-32 bg-transparent text-sm outline-none placeholder:text-slate-400"
                placeholder="Search..."
              />
              <span className="text-xs text-slate-400">
                ⌘ K
              </span>
            </div>

            <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-red-500" />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 sm:flex">
              JD
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}

        {activePage === "Dashboard" ? (

          <div className="mx-auto max-w-[1600px] p-5 md:p-9">

            {/* DASHBOARD INTRO */}
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  Good morning, James 👋
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  Here's what's happening with your IT operations today.
                </p>
              </div>

              <button
                onClick={() => setActivePage("All Tickets")}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
              >
                <Plus size={18} />
                Create New Ticket
              </button>
            </div>

            {/* STAT CARDS */}
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-500">
                        {stat.title}
                      </p>

                      <div className={`rounded-xl p-2.5 ${colors[stat.color]}`}>
                        <Icon size={20} />
                      </div>
                    </div>

                    <div className="mt-5 flex items-end justify-between">
                      <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                        {stat.value}
                      </h3>

                      <span
                        className={`mb-1 flex items-center gap-1 text-xs font-semibold ${
                          stat.positive
                            ? "text-emerald-600"
                            : "text-red-500"
                        }`}
                      >
                        {stat.positive ? (
                          <ArrowUpRight size={15} />
                        ) : (
                          <ArrowDownRight size={15} />
                        )}

                        {stat.change}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      Compared to last month
                    </p>
                  </div>
                );
              })}
            </section>

            {/* CHARTS */}
            <section className="mt-7 grid gap-6 xl:grid-cols-[1.6fr_1fr]">

              {/* TICKET OVERVIEW */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Ticket Overview
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Support requests over the last 7 days
                    </p>
                  </div>

                  <button className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600">
                    Last 7 days
                    <ChevronDown size={13} className="ml-2 inline" />
                  </button>
                </div>

                <div className="mt-8 flex h-[210px] items-end justify-around gap-3 border-b border-slate-100 pb-2">

                  {[
                    ["Mon", 48, 30],
                    ["Tue", 72, 45],
                    ["Wed", 58, 38],
                    ["Thu", 88, 52],
                    ["Fri", 65, 42],
                    ["Sat", 42, 26],
                    ["Sun", 75, 48],
                  ].map(([day, total, resolved]) => (

                    <div
                      key={String(day)}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                    >
                      <div className="flex h-[175px] w-full max-w-[44px] items-end gap-1">

                        <div
                          className="w-1/2 rounded-t-md bg-blue-600"
                          style={{ height: `${Number(total)}%` }}
                        />

                        <div
                          className="w-1/2 rounded-t-md bg-blue-200"
                          style={{ height: `${Number(resolved)}%` }}
                        />
                      </div>

                      <span className="text-xs text-slate-400">
                        {day}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex gap-5 text-xs text-slate-500">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-blue-600" />
                    Created
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-blue-200" />
                    Resolved
                  </span>
                </div>
              </div>

              {/* TICKET PRIORITIES */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">

                <h3 className="font-bold text-slate-900">
                  Ticket Priorities
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Distribution of active tickets
                </p>

                <div className="mt-8 space-y-7">

                  {[
                    ["Critical", 18, "bg-red-500", "18%"],
                    ["High", 35, "bg-orange-500", "35%"],
                    ["Medium", 32, "bg-blue-500", "32%"],
                    ["Low", 15, "bg-emerald-500", "15%"],
                  ].map(([label, amount, color, percentage]) => (

                    <div key={String(label)}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-slate-600">
                          {label}
                        </span>

                        <span className="font-semibold text-slate-800">
                          {percentage}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${color}`}
                          style={{ width: `${amount}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl bg-blue-50 p-4">
                  <p className="text-sm font-semibold text-blue-800">
                    248 active tickets
                  </p>

                  <p className="mt-1 text-xs text-blue-600">
                    Across all departments
                  </p>
                </div>
              </div>
            </section>

            {/* RECENT TICKETS */}
            <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

                <div>
                  <h3 className="font-bold text-slate-900">
                    Recent Support Tickets
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    Monitor and manage the latest support requests.
                  </p>
                </div>

                <button
                  onClick={() => setActivePage("All Tickets")}
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View all tickets →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left">

                  <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-6 py-4">Ticket</th>
                      <th className="px-6 py-4">Requested By</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {tickets.map((ticket) => (

                      <tr
                        key={ticket.id}
                        className="transition hover:bg-slate-50/70"
                      >
                        <td className="px-6 py-4">
                          <p className="text-xs font-semibold text-blue-600">
                            {ticket.id}
                          </p>

                          <p className="mt-1 text-sm font-medium text-slate-800">
                            {ticket.title}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">
                              {ticket.initials}
                            </div>

                            <div>
                              <p className="text-sm font-medium text-slate-700">
                                {ticket.user}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                {ticket.department}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                              ticket.color === "red"
                                ? "bg-red-50 text-red-600"
                                : ticket.color === "orange"
                                ? "bg-orange-50 text-orange-600"
                                : ticket.color === "blue"
                                ? "bg-blue-50 text-blue-600"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            {ticket.priority}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                              ticket.status === "Resolved"
                                ? "bg-emerald-50 text-emerald-700"
                                : ticket.status === "Open"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {ticket.status}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                            <MoreHorizontal size={19} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-xs text-slate-400">

                <span>
                  Showing 5 of 1,284 tickets
                </span>

                <div className="flex gap-2">
                  <button className="rounded-lg border border-slate-200 px-3 py-2 hover:bg-slate-50">
                    Previous
                  </button>

                  <button className="rounded-lg border border-slate-200 px-3 py-2 hover:bg-slate-50">
                    Next
                  </button>
                </div>
              </div>
            </section>

            <footer className="py-8 text-center text-xs text-slate-400">
              © 2026 NexusDesk. Enterprise IT Operations Platform.
            </footer>
          </div>

        ) : activePage === "Employees" ? (

  <Employees />

) : activePage === "Analytics" ? (

  <Analytics />

) : activePage === "All Tickets" ? (

  <Tickets />

        ) : (

          /* OTHER PAGE PLACEHOLDERS */
          <div className="mx-auto max-w-[1600px] p-5 md:p-9">

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

              <h1 className="text-2xl font-bold text-slate-900">
                {activePage}
              </h1>

              <p className="mt-3 text-sm text-slate-500">
                Welcome to the {activePage} section of NexusDesk.
              </p>

              <p className="mt-2 text-sm text-slate-400">
                This module will be available soon.
              </p>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
