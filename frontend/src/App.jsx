import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import Sidebar from "./components/common/Sidebar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import AddTask from "./pages/AddTask";
import TaskDetails from "./pages/TaskDetails";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top navigation bar */}
      <Navbar />

      {/* Page body: sidebar + main content */}
      <div className="mx-auto flex max-w-7xl">
        {/* Left sidebar — hidden on mobile, managed by Navbar drawer */}
        <Sidebar />

        {/* Main content area */}
        <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">
          <Routes>
            <Route path="/"           element={<Dashboard />} />
            <Route path="/tasks"      element={<Tasks />} />
            <Route path="/tasks/new"  element={<AddTask />} />
            <Route path="/tasks/:id"  element={<TaskDetails />} />
            <Route path="*"           element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
