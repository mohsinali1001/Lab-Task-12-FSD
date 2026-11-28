import { NavLink } from "react-router-dom";
import { navItems } from "./navItems";

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 p-4 md:block">
      <nav className="sticky top-20 space-y-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                isActive
                  ? "bg-blue-700 text-white"
                  : "text-slate-700 hover:bg-slate-200"
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
