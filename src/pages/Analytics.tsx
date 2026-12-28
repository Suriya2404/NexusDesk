
import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from "recharts";

import {
  BarChart3,
  Ticket,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  Download,
  CalendarDays,
  Users,
} from "lucide-react";

const weeklyData = [
  { day: "Mon", created: 42, resolved: 31 },
  { day: "Tue", created: 58, resolved: 45 },
  { day: "Wed", created: 48, resolved: 39 },
  { day: "Thu", created: 75, resolved: 61 },
  { day: "Fri", created: 65, resolved: 54 },
  { day: "Sat", created: 35, resolved: 29 },
  { day: "Sun", created: 28, resolved: 24 },
];

const monthlyData = [
  { month: "Jan", created: 120, resolved: 105 },
  { month: "Feb", created: 145, resolved: 130 },
  { month: "Mar", created: 138, resolved: 125 },
  { month: "Apr", created: 180, resolved: 160 },
  { month: "May", created: 165, resolved: 150 },
  { month: "Jun", created: 210, resolved: 190 },
  { month: "Jul", created: 195, resolved: 175 },
  { month: "Aug", created: 230, resolved: 210 },
  { month: "Sep", created: 205, resolved: 190 },
  { month: "Oct", created: 250, resolved: 225 },
  { month: "Nov", created: 220, resolved: 205 },
  { month: "Dec", created: 275, resolved: 248 },
];

const priorityData = [
  { name: "Critical", value: 18, color: "#ef4444" },
  { name: "High", value: 35, color: "#f97316" },
  { name: "Medium", value: 32, color: "#3b82f6" },
  { name: "Low", value: 15, color: "#10b981" },
];

const departmentData = [
  { department: "Engineering", tickets: 145 },
  { department: "Finance", tickets: 95 },
  { department: "Marketing", tickets: 82 },
  { department: "Operations", tickets: 118 },
  { department: "HR", tickets: 64 },
  { department: "Sales", tickets: 105 },
];

const engineerData = [
  { name: "Alex Morgan", resolved: 86, pending: 12 },
  { name: "Sarah Chen", resolved: 74, pending: 9 },
  { name: "Daniel Kim", resolved: 68, pending: 15 },
  { name: "James Wilson", resolved: 59, pending: 8 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
        <p className="mb-2 text-xs font-semibold text-slate-700">
          {label}
        </p>

        {payload.map((item: any, index: number) => (
          <p
            key={index}
            className="mb-1 text-xs font-medium"
            style={{ color: item.color }}
          >
            {item.name}: {item.value}
          </p>
        ))}
      </div>
    );
  }

  return null;
};

function Analytics() {
  const [dateRange, setDateRange] = useState("7 Days");

  const trendData = useMemo(() => {
    return dateRange === "12 Months" ? monthlyData : weeklyData;
  }, [dateRange]);

  const metrics = [
    {
      title: "Total Tickets",
      value: "1,284",
      change: "+12.8%",
      icon: Ticket,
      iconStyle: "bg-blue-50 text-blue-600",
      positive: true,
    },
    {
      title: "Resolved Tickets",
      value: "936",
      change: "+18.4%",
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
      positive: true,
    },
    {
      title: "Pending Tickets",
      value: "248",
      change: "-5.2%",
      icon: Clock,
      iconStyle: "bg-orange-50 text-orange-600",
      positive: true,
    },
    {
      title: "Critical Tickets",
      value: "18",
      change: "+2.1%",
      icon: AlertTriangle,
      iconStyle: "bg-red-50 text-red-600",
      positive: false,
    },
  ];

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Analytics Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor support performance, ticket trends and team productivity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5">
            <CalendarDays size={16} className="text-slate-400" />
            <select
              value={dateRange}
              onChange={(event) => setDateRange(event.target.value)}
              className="bg-transparent text-sm font-medium text-slate-600 outline-none"
            >
              <option value="7 Days">Last 7 Days</option>
              <option value="12 Months">Last 12 Months</option>
            </select>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* METRIC CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {metric.title}
                </p>

                <div className={`rounded-xl p-3 ${metric.iconStyle}`}>
                  <Icon size={20} />
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between">
                <h2 className="text-3xl font-bold text-slate-900">
                  {metric.value}
                </h2>

                <span
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    metric.positive
                      ? "text-emerald-600"
                      : "text-red-500"
                  }`}
                >
                  <TrendingUp size={14} />
                  {metric.change}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Compared to previous period
              </p>
            </div>
          );
        })}
      </div>

      {/* TICKET TREND */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Ticket Trends
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Comparison of created and resolved support tickets.
            </p>
          </div>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            {dateRange}
          </span>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="createdGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="resolvedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />

              <XAxis
                dataKey={dateRange === "12 Months" ? "month" : "day"}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip content={<CustomTooltip />} />

              <Legend />

              <Area
                type="monotone"
                dataKey="created"
                name="Created"
                stroke="#3b82f6"
                strokeWidth={3}
                fill="url(#createdGradient)"
              />

              <Area
                type="monotone"
                dataKey="resolved"
                name="Resolved"
                stroke="#10b981"
                strokeWidth={3}
                fill="url(#resolvedGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PRIORITY AND DEPARTMENT */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* PRIORITY DISTRIBUTION */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Ticket Priority Distribution
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Breakdown of tickets by priority level.
          </p>

          <div className="mt-5 grid items-center gap-3 sm:grid-cols-2">
            <div className="h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={4}
                  >
                    {priorityData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-5">
              {priorityData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-slate-600">
                      {item.name}
                    </span>
                  </div>

                  <span className="text-sm font-bold text-slate-800">
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DEPARTMENT PERFORMANCE */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Department-wise Tickets
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Support request volume across departments.
          </p>

          <div className="mt-5 h-[270px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={departmentData}
                layout="vertical"
                margin={{ left: 10, right: 15 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />

                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  type="category"
                  dataKey="department"
                  width={85}
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip content={<CustomTooltip />} />

                <Bar
                  dataKey="tickets"
                  name="Tickets"
                  fill="#3b82f6"
                  radius={[0, 6, 6, 0]}
                  barSize={19}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ENGINEER PERFORMANCE */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <Users size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Engineer Performance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Overview of resolved and pending tickets by engineer.
            </p>
          </div>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={engineerData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip content={<CustomTooltip />} />

              <Legend />

              <Bar
                dataKey="resolved"
                name="Resolved"
                stackId="a"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="pending"
                name="Pending"
                stackId="a"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <BarChart3 size={19} className="mt-0.5 shrink-0 text-blue-600" />

        <div>
          <p className="text-sm font-semibold text-blue-900">
            Analytics insights
          </p>

          <p className="mt-1 text-xs leading-5 text-blue-700">
            These visualizations currently use demonstration data. Live analytics
            will be connected to the NexusDesk ticket and employee records during
            backend integration.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
