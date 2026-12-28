
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Trash2,
  Eye,
  X,
  Ticket,
  Clock,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Filter,
  User,
  Building2,
  CalendarDays,
  ClipboardList,
} from "lucide-react";

type Priority = "Low" | "Medium" | "High" | "Critical";
type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed";

type TicketRecord = {
  id: string;
  title: string;
  description: string;
  employee: string;
  department: string;
  priority: Priority;
  status: TicketStatus;
  assignee: string;
  date: string;
};

const STORAGE_KEY = "nexusdesk_tickets_v1";

const initialTickets: TicketRecord[] = [
  {
    id: "TKT-1001",
    title: "Unable to access company email",
    description: "Employee cannot log in to their company Outlook account.",
    employee: "John Smith",
    department: "Human Resources",
    priority: "High",
    status: "Open",
    assignee: "Unassigned",
    date: "2026-12-20",
  },
  {
    id: "TKT-1002",
    title: "Laptop running extremely slow",
    description: "Laptop performance has decreased significantly during daily operations.",
    employee: "Sarah Johnson",
    department: "Finance",
    priority: "Medium",
    status: "In Progress",
    assignee: "Alex Morgan",
    date: "2026-12-21",
  },
  {
    id: "TKT-1003",
    title: "VPN connection issue",
    description: "Unable to establish a VPN connection while working remotely.",
    employee: "Michael Brown",
    department: "Engineering",
    priority: "Critical",
    status: "Open",
    assignee: "Daniel Kim",
    date: "2026-12-22",
  },
  {
    id: "TKT-1004",
    title: "Printer not responding",
    description: "The printer is not responding to print commands.",
    employee: "Emily Davis",
    department: "Marketing",
    priority: "Low",
    status: "Resolved",
    assignee: "Sarah Chen",
    date: "2026-12-23",
  },
  {
    id: "TKT-1005",
    title: "Software installation request",
    description: "Requesting installation of approved development software.",
    employee: "David Wilson",
    department: "Engineering",
    priority: "Medium",
    status: "In Progress",
    assignee: "Alex Morgan",
    date: "2026-12-24",
  },
  {
    id: "TKT-1006",
    title: "Cannot access shared drive",
    description: "Shared department folder is inaccessible.",
    employee: "Olivia Taylor",
    department: "Operations",
    priority: "High",
    status: "Closed",
    assignee: "Daniel Kim",
    date: "2026-12-25",
  },
];

const engineers = [
  "Unassigned",
  "Alex Morgan",
  "Sarah Chen",
  "Daniel Kim",
];

const departments = [
  "Human Resources",
  "Finance",
  "Engineering",
  "Marketing",
  "Operations",
  "Sales",
  "IT",
];

const priorityStyles: Record<Priority, string> = {
  Low: "bg-slate-100 text-slate-600",
  Medium: "bg-blue-50 text-blue-700",
  High: "bg-orange-50 text-orange-700",
  Critical: "bg-red-50 text-red-700",
};

const statusStyles: Record<TicketStatus, string> = {
  Open: "bg-blue-50 text-blue-700",
  "In Progress": "bg-amber-50 text-amber-700",
  Resolved: "bg-emerald-50 text-emerald-700",
  Closed: "bg-slate-100 text-slate-600",
};

function loadTickets(): TicketRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Unable to load tickets:", error);
  }

  return initialTickets;
}

function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function Tickets() {
  const [tickets, setTickets] = useState<TicketRecord[]>(loadTickets);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [selectedTicket, setSelectedTicket] =
    useState<TicketRecord | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formEmployee, setFormEmployee] = useState("");
  const [formDepartment, setFormDepartment] = useState("Engineering");
  const [formPriority, setFormPriority] = useState<Priority>("Medium");
  const [formDescription, setFormDescription] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch (error) {
      console.error("Unable to save tickets:", error);
    }
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        ticket.id.toLowerCase().includes(searchValue) ||
        ticket.title.toLowerCase().includes(searchValue) ||
        ticket.employee.toLowerCase().includes(searchValue) ||
        ticket.department.toLowerCase().includes(searchValue) ||
        ticket.assignee.toLowerCase().includes(searchValue) ||
        ticket.description.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        ticket.department === departmentFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesDepartment
      );
    });
  }, [tickets, search, statusFilter, priorityFilter, departmentFilter]);

  const openCount = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const inProgressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  const totalCount = tickets.length;

  const createTicket = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formTitle.trim() || !formEmployee.trim()) {
      return;
    }

    const nextNumber =
      tickets.reduce((max, ticket) => {
        const number = Number(ticket.id.replace("TKT-", ""));
        return Math.max(max, number);
      }, 1000) + 1;

    const newTicket: TicketRecord = {
      id: `TKT-${nextNumber}`,
      title: formTitle.trim(),
      description: formDescription.trim(),
      employee: formEmployee.trim(),
      department: formDepartment,
      priority: formPriority,
      status: "Open",
      assignee: "Unassigned",
      date: new Date().toISOString().split("T")[0],
    };

    setTickets((previous) => [newTicket, ...previous]);

    setFormTitle("");
    setFormEmployee("");
    setFormDepartment("Engineering");
    setFormPriority("Medium");
    setFormDescription("");
    setShowModal(false);
  };

  const updateStatus = (id: string, status: TicketStatus) => {
    setTickets((previous) =>
      previous.map((ticket) =>
        ticket.id === id ? { ...ticket, status } : ticket
      )
    );
  };

  const assignEngineer = (id: string, assignee: string) => {
    setTickets((previous) =>
      previous.map((ticket) =>
        ticket.id === id ? { ...ticket, assignee } : ticket
      )
    );
  };

  const deleteTicket = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (!confirmed) return;

    setTickets((previous) =>
      previous.filter((ticket) => ticket.id !== id)
    );

    setActiveMenu(null);
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
    setDepartmentFilter("All");
  };

  const resetDemoData = () => {
    const confirmed = window.confirm(
      "Reset all tickets to the original demo data?"
    );

    if (!confirmed) return;

    setTickets(initialTickets);
    clearFilters();
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            All Tickets
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage, track and resolve IT support requests.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <RotateCcw size={16} />
            Reset Demo
          </button>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={17} />
            Create New Ticket
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Tickets
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {totalCount}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Ticket size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            All support requests
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Open Tickets
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {openCount}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <AlertCircle size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Awaiting attention
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                In Progress
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {inProgressCount}
              </h2>
            </div>
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Clock size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Currently being handled
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Resolved Tickets
              </p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {resolvedCount}
              </h2>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <CheckCircle2 size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Successfully resolved
          </p>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Support Requests
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage all submitted tickets.
              </p>
            </div>

            <div className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredTickets.length}
              </span>{" "}
              of {tickets.length} tickets
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-5 flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search tickets, employees, departments..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(event) => setPriorityFilter(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>

              <select
                value={departmentFilter}
                onChange={(event) => setDepartmentFilter(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Departments</option>
                {departments.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>

              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                <Filter size={15} />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Ticket Details
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Requested By
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Priority
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Status
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Assigned To
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Created
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {ticket.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {ticket.id}
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {ticket.employee}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {ticket.department}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[ticket.priority]}`}
                    >
                      {ticket.priority}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={ticket.status}
                      onChange={(event) =>
                        updateStatus(
                          ticket.id,
                          event.target.value as TicketStatus
                        )
                      }
                      className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold outline-none ${statusStyles[ticket.status]}`}
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={ticket.assignee}
                      onChange={(event) =>
                        assignEngineer(ticket.id, event.target.value)
                      }
                      className="max-w-[150px] rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-600 outline-none focus:border-blue-400"
                    >
                      {engineers.map((engineer) => (
                        <option key={engineer} value={engineer}>
                          {engineer}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {formatDate(ticket.date)}
                  </td>

                  <td className="relative px-5 py-4">
                    <button
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === ticket.id ? null : ticket.id
                        )
                      }
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {activeMenu === ticket.id && (
                      <div className="absolute right-8 top-12 z-20 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                        <button
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setActiveMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={15} />
                          View Details
                        </button>

                        <button
                          onClick={() => deleteTicket(ticket.id)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                          Delete Ticket
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div className="rounded-2xl bg-slate-100 p-4 text-slate-400">
                        <ClipboardList size={28} />
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-slate-800">
                        No tickets found
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filter settings.
                      </p>
                      <button
                        onClick={clearFilters}
                        className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-slate-200 px-5 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            Displaying {filteredTickets.length} ticket(s)
          </p>
          <p>
            NexusDesk IT Support Management
          </p>
        </div>
      </div>

      {/* Create Ticket Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Create New Ticket
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Submit a new IT support request.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={createTicket} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Issue Title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(event) => setFormTitle(event.target.value)}
                  placeholder="e.g. Unable to access company email"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Employee Name *
                </label>
                <input
                  type="text"
                  required
                  value={formEmployee}
                  onChange={(event) => setFormEmployee(event.target.value)}
                  placeholder="Enter employee name"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Department
                  </label>
                  <select
                    value={formDepartment}
                    onChange={(event) =>
                      setFormDepartment(event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-400"
                  >
                    {departments.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Priority
                  </label>
                  <select
                    value={formPriority}
                    onChange={(event) =>
                      setFormPriority(event.target.value as Priority)
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-400"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={formDescription}
                  onChange={(event) =>
                    setFormDescription(event.target.value)
                  }
                  placeholder="Describe the issue in detail..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {selectedTicket.id}
                </p>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  Ticket Details
                </h2>
              </div>

              <button
                onClick={() => setSelectedTicket(null)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {selectedTicket.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[selectedTicket.priority]}`}
                  >
                    {selectedTicket.priority} Priority
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedTicket.status]}`}
                  >
                    {selectedTicket.status}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Description
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {selectedTicket.description || "No description provided."}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <User size={17} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Requested By</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {selectedTicket.employee}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
                    <Building2 size={17} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Department</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {selectedTicket.department}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                    <User size={17} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Assigned To</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {selectedTicket.assignee}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                    <CalendarDays size={17} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Created On</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {formatDate(selectedTicket.date)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tickets;
