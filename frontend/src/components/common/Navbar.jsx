import { NavLink } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { navItems } from "./navItems";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-blue-700" />
          <span className="text-lg font-bold">Student Task Planner</span>
        </div>
        <span className="hidden text-sm text-slate-500 sm:block">Lab 12 - Full Stack Development</span>
      </div>

      {/* Compact navigation shown on small screens only (the sidebar is hidden there) */}
      <nav className="flex border-t border-slate-100 md:hidden">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 items-center justify-center gap-1 py-2 text-xs font-medium ${
                isActive ? "bg-blue-50 text-blue-700" : "text-slate-600"
              }`
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
