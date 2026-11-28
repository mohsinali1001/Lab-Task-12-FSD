import { NavLink } from "react-router-dom";
import { navItems } from "./navItems";

/**
 * Persistent sidebar navigation — visible on md+ screens.
 * Hidden on mobile (the Navbar drawer handles mobile navigation).
 */
export default function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 md:block">
      <nav className="sticky top-20 space-y-1 p-4">
        {/* Section label */}
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Navigation
        </p>

        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-700 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
