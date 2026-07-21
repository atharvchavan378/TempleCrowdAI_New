/**
 * Role-aware sidebar navigation for the dashboard layout. Shows a
 * different set of links depending on whether the current user is an
 * admin, temple owner, or visitor.
 */

import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiHome,
  FiCheckSquare,
  FiImage,
  FiHeart,
  FiCompass,
  FiCpu,
  FiTruck,
  FiUser,
  FiSettings,
  FiUpload,
} from "react-icons/fi";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/utils/cn";

interface SidebarLink {
  label: string;
  to: string;
  icon: React.ReactNode;
}

const adminLinks: SidebarLink[] = [
  { label: "Overview", to: "/dashboard", icon: <FiGrid size={17} /> },
  { label: "Manage Users", to: "/dashboard/admin/users", icon: <FiUsers size={17} /> },
  { label: "Manage Temples", to: "/dashboard/admin/temples", icon: <FiHome size={17} /> },
  { label: "Pending Approvals", to: "/dashboard/admin/approvals", icon: <FiCheckSquare size={17} /> },
];

const ownerLinks: SidebarLink[] = [
  {
    label: "Overview",
    to: "/dashboard",
    icon: <FiGrid size={17} />,
  },
  {
    label: "My Temples",
    to: "/dashboard/owner/temples",
    icon: <FiHome size={17} />,
  },
  {
    label: "Gallery Manager",
    to: "/dashboard/owner/gallery",
    icon: <FiImage size={17} />,
  },
  {
    label: "Daily Data Upload",
    to: "/dashboard/owner/daily-data",
    icon: <FiUpload size={17} />,
  },
];

const visitorLinks: SidebarLink[] = [
  { label: "Overview", to: "/dashboard", icon: <FiGrid size={17} /> },
  { label: "Favorite Temples", to: "/dashboard/visitor/favorites", icon: <FiHeart size={17} /> },
];

const aiLinks: SidebarLink[] = [
  { label: "AI Chatbot", to: "/ai/chatbot", icon: <FiCpu size={17} /> },
  { label: "Crowd Prediction", to: "/ai/crowd-prediction", icon: <FiCompass size={17} /> },
  { label: "Parking Prediction", to: "/ai/parking-prediction", icon: <FiTruck size={17} /> },
];

const accountLinks: SidebarLink[] = [
  { label: "Profile", to: "/profile", icon: <FiUser size={17} /> },
  { label: "Settings", to: "/settings", icon: <FiSettings size={17} /> },
];

export function Sidebar() {
  const { user } = useAuth();

  const roleLinks =
    user?.role === "admin" ? adminLinks : user?.role === "temple_owner" ? ownerLinks : visitorLinks;

  const renderGroup = (title: string, links: SidebarLink[]) => (
    <div className="mb-6">
      <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">{title}</p>
      <div className="space-y-0.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/dashboard"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
              )
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </div>
    </div>
  );

  return (
    <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-6 lg:flex">
      {renderGroup("Dashboard", roleLinks)}
      {renderGroup("AI Features", aiLinks)}
      {renderGroup("Account", accountLinks)}
    </aside>
  );
}