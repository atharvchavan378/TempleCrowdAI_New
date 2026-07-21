/**
 * Dashboard overview: renders a different set of stat cards and
 * charts depending on the current user's role (admin, temple owner,
 * or visitor).
 */

import { useAuth } from "@/hooks/useAuth";
import AdminDashboard from "@/pages/dashboard/admin/AdminDashboard";
import OwnerDashboard from "@/pages/dashboard/owner/OwnerDashboard";
import VisitorDashboard from "@/pages/dashboard/visitor/VisitorDashboard";

export default function DashboardOverview() {
  const { user } = useAuth();

  if (user?.role === "admin") return <AdminDashboard />;
  if (user?.role === "temple_owner") return <OwnerDashboard />;
  return <VisitorDashboard />;
}
