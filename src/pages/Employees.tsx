
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  UserCheck,
  Building2,
  Ticket,
  MoreHorizontal,
  Pencil,
  Trash2,
  X,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";

type Employee = {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  status: "Active" | "Inactive";
};

const STORAGE_KEY = "nexusdesk_employees_v1";

const initialEmployees: Employee[] = [
  {
    id: "EMP-1001",
    name: "John Smith",
    email: "john.smith@company.com",
    phone: "+91 9876543210",
    department: "Engineering",
    role: "Software Engineer",
    status: "Active",
  },
  {
    id: "EMP-1002",
    name: "Sarah Johnson",
    email: "sarah.j@company.com",
    phone: "+91 9876543211",
    department: "Finance",
    role: "Financial Analyst",
    status: "Active",
  },
  {
    id: "EMP-1003",
    name: "Michael Brown",
    email: "michael.b@company.com",
    phone: "+91 9876543212",
    department: "Engineering",
    role: "Senior Developer",
    status: "Active",
  },
  {
    id: "EMP-1004",
    name: "Emily Davis",
    email: "emily.d@company.com",
    phone: "+91 9876543213",
    department: "Marketing",
    role: "Marketing Executive",
    status: "Active",
  },
  {
    id: "EMP-1005",
    name: "David Wilson",
    email: "david.w@company.com",
    phone: "+91 9876543214",
    department: "Operations",
    role: "Operations Manager",
    status: "Inactive",
  },
  {
    id: "EMP-1006",
    name: "Olivia Taylor",
    email: "olivia.t@company.com",
    phone: "+91 9876543215",
    department: "Human Resources",
    role: "HR Executive",
    status: "Active",
  },
  {
    id: "EMP-1007",
    name: "Daniel Kim",
    email: "daniel.k@company.com",
    phone: "+91 9876543216",
    department: "IT",
    role: "IT Support Engineer",
    status: "Active",
  },
  {
    id: "EMP-1008",
    name: "Sophia Martinez",
    email: "sophia.m@company.com",
    phone: "+91 9876543217",
    department: "Sales",
    role: "Sales Executive",
    status: "Active",
  },
];

const departments = [
  "Engineering",
  "Finance",
  "Marketing",
  "Operations",
  "Human Resources",
  "IT",
  "Sales",
];

function loadEmployees(): Employee[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error("Unable to load employees:", error);
  }

  return initialEmployees;
}

function Employees() {
  const [employees, setEmployees] = useState<Employee[]>(loadEmployees);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [role, setRole] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const value = search.toLowerCase();

      const matchesSearch =
        employee.name.toLowerCase().includes(value) ||
        employee.email.toLowerCase().includes(value) ||
        employee.id.toLowerCase().includes(value) ||
        employee.role.toLowerCase().includes(value);

      const matchesDepartment =
        departmentFilter === "All" ||
        employee.department === departmentFilter;

      const matchesStatus =
        statusFilter === "All" || employee.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [employees, search, departmentFilter, statusFilter]);

  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setDepartment("Engineering");
    setRole("");
    setEditingEmployee(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (employee: Employee) => {
    setEditingEmployee(employee);
    setName(employee.name);
    setEmail(employee.email);
    setPhone(employee.phone);
    setDepartment(employee.department);
    setRole(employee.role);
    setActiveMenu(null);
    setShowModal(true);
  };

  const saveEmployee = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !role.trim()) return;

    if (editingEmployee) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingEmployee.id
            ? {
                ...employee,
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                department,
                role: role.trim(),
              }
            : employee
        )
      );
    } else {
      const nextNumber =
        employees.reduce((max, employee) => {
          const number = Number(employee.id.replace("EMP-", ""));
          return Math.max(max, number);
        }, 1000) + 1;

      const newEmployee: Employee = {
        id: `EMP-${nextNumber}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        department,
        role: role.trim(),
        status: "Active",
      };

      setEmployees((previous) => [newEmployee, ...previous]);
    }

    setShowModal(false);
    resetForm();
  };

  const deleteEmployee = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    setEmployees((previous) =>
      previous.filter((employee) => employee.id !== id)
    );

    setActiveMenu(null);
  };

  const toggleStatus = (id: string) => {
    setEmployees((previous) =>
      previous.map((employee) =>
        employee.id === id
          ? {
              ...employee,
              status:
                employee.status === "Active" ? "Inactive" : "Active",
            }
          : employee
      )
    );

    setActiveMenu(null);
  };

  const clearFilters = () => {
    setSearch("");
    setDepartmentFilter("All");
    setStatusFilter("All");
  };

  const getInitials = (fullName: string) =>
    fullName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const avatarColors = [
    "bg-blue-100 text-blue-700",
    "bg-violet-100 text-violet-700",
    "bg-emerald-100 text-emerald-700",
    "bg-orange-100 text-orange-700",
    "bg-pink-100 text-pink-700",
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Employees
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage employee profiles and department information.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={17} />
          Add Employee
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Employees</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {employees.length}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">Registered employees</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Active Employees</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {activeCount}
              </h2>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <UserCheck size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">Currently active</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Inactive Employees</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {employees.length - activeCount}
              </h2>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <Users size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">Currently inactive</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Departments</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {new Set(employees.map((e) => e.department)).size}
              </h2>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Building2 size={22} />
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-400">Across the organization</p>
        </div>
      </div>

      {/* Employee Directory */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Employee Directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage your organization's employees.
              </p>
            </div>

            <span className="text-sm text-slate-500">
              {filteredEmployees.length} employees found
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search employees..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
            >
              <option value="All">All Departments</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              onClick={clearFilters}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Employee Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                {[
                  "Employee",
                  "Employee ID",
                  "Department",
                  "Role",
                  "Contact",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((employee, index) => (
                <tr
                  key={employee.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${avatarColors[index % avatarColors.length]}`}
                      >
                        {getInitials(employee.name)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {employee.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {employee.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-600">
                    {employee.id}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                      {employee.department}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {employee.role}
                  </td>

                  <td className="px-5 py-4">
                    <div className="space-y-1">
                      <p className="flex items-center gap-2 text-xs text-slate-600">
                        <Mail size={13} className="text-slate-400" />
                        {employee.email}
                      </p>
                      <p className="flex items-center gap-2 text-xs text-slate-400">
                        <Phone size={13} />
                        {employee.phone || "Not provided"}
                      </p>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        employee.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          employee.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {employee.status}
                    </span>
                  </td>

                  <td className="relative px-5 py-4">
                    <button
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === employee.id ? null : employee.id
                        )
                      }
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {activeMenu === employee.id && (
                      <div className="absolute right-8 top-12 z-20 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                        <button
                          onClick={() => openEditModal(employee)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Pencil size={15} />
                          Edit Employee
                        </button>

                        <button
                          onClick={() => toggleStatus(employee.id)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <UserCheck size={15} />
                          {employee.status === "Active"
                            ? "Deactivate"
                            : "Activate"}
                        </button>

                        <button
                          onClick={() => deleteEmployee(employee.id)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                          Delete Employee
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <Users size={30} className="text-slate-300" />
                      <h3 className="mt-3 text-sm font-semibold text-slate-800">
                        No employees found
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        Try changing your search or filters.
                      </p>
                      <button
                        onClick={clearFilters}
                        className="mt-4 text-sm font-semibold text-blue-600"
                      >
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-400">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>

      {/* Add / Edit Employee Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingEmployee ? "Edit Employee" : "Add New Employee"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter employee information below.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveEmployee} className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="employee@company.com"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+91 9876543210"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(event) => setDepartment(event.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-400"
                  >
                    {departments.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Job Role *
                  </label>
                  <input
                    required
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    placeholder="e.g. Developer"
                    className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Plus size={16} />
                  {editingEmployee ? "Save Changes" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Employees;
