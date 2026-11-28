import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { navItems } from "./navItems";

/**
 * Top navigation bar.
 *
 * useState: controls whether the mobile nav drawer is open.
 * The mobile drawer duplicates the sidebar nav links so the app
 * is fully navigable on small screens where the sidebar is hidden.
 */
export default function Navbar() {
  // useState: mobile menu open/closed
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-900 hover:text-blue-700">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="text-base">Student Task Planner</span>
        </Link>

        {/* Centre label — hidden on mobile */}
        <span className="hidden text-sm font-medium text-slate-400 sm:block">
          Air University · Lab 12
        </span>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Student label */}
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 sm:flex">
            <div className="h-5 w-5 rounded-full bg-blue-600 text-xs font-bold text-white flex items-center justify-center">
              S
            </div>
            <span className="text-sm font-medium text-slate-700">Student</span>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav className="border-t border-slate-100 bg-white px-4 pb-4 md:hidden">
          <div className="mt-3 space-y-1">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
