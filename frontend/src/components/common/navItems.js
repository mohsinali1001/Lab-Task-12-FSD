import { LayoutDashboard, ListTodo, PlusCircle } from "lucide-react";

export const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/tasks", label: "All Tasks", icon: ListTodo, end: true },
  { to: "/tasks/new", label: "Add Task", icon: PlusCircle, end: true }
];
