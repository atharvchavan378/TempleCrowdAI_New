/**
 * Layout for authenticated dashboard pages: persistent sidebar,
 * top bar with theme toggle, notification bell, and user menu, 
 * and a scrollable content outlet.
 */

import { Link, Outlet } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import { Sidebar } from "@/layouts/Sidebar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import { USER_ROLE_LABELS } from "@/config/constants";
import NotificationBell from "@/components/common/NotificationBell";

export function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 px-6 py-3.5">
          <Link to="/" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary-600">
            <FiHome size={16} /> Back to Site
          </Link>
          <div className="flex items-center gap-4">
            <NotificationBell />
            <ThemeToggle />
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700 dark:bg-primary-500/15 dark:text-primary-400">
                {user?.full_name.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{user?.full_name}</p>
                <p className="text-xs text-gray-400">{user ? USER_ROLE_LABELS[user.role] : ""}</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}