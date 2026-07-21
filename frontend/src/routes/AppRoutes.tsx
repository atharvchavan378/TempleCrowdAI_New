/**
 * Central route configuration for the entire application, wiring up
 * public pages, auth pages, protected dashboard routes (with
 * role-based sub-guards), and AI feature pages.
 */
import HeatmapPage from "@/pages/heatmap/HeatmapPage";
import { Routes, Route } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { RoleRoute } from "@/routes/RoleRoute";

import Home from "@/pages/Home";
import Login from "@/pages/auth/Login";
import Signup from "@/pages/auth/Signup";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";

import TempleList from "@/pages/temple/TempleList";
import TempleDetails from "@/pages/temple/TempleDetails";
import TempleRegister from "@/pages/temple/TempleRegister";
import TempleEdit from "@/pages/temple/TempleEdit";

import DashboardOverview from "@/pages/dashboard/DashboardOverview";
import ManageUsers from "@/pages/dashboard/admin/ManageUsers";
import ManageTemples from "@/pages/dashboard/admin/ManageTemples";
import PendingApprovals from "@/pages/dashboard/admin/PendingApprovals";
import MyTemples from "@/pages/dashboard/owner/MyTemples";
import GalleryManager from "@/pages/dashboard/owner/GalleryManager";
import DailyDataUpload from "@/pages/dashboard/owner/DailyDataUpload"; // Added import
import Favorites from "@/pages/dashboard/visitor/Favorites";

import ChatbotPage from "@/pages/ai/ChatbotPage";
import CrowdPredictionPage from "@/pages/ai/CrowdPredictionPage";
import ParkingPredictionPage from "@/pages/ai/ParkingPredictionPage";
import RecommendationsPage from "@/pages/ai/RecommendationsPage";

import Profile from "@/pages/profile/Profile";
import Settings from "@/pages/profile/Settings";
import NotFound from "@/pages/NotFound";

export function AppRoutes() {
  return (
    <Routes>
      {/* Public site */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/temples" element={<TempleList />} />
        <Route path="/temples/:id" element={<TempleDetails />} />
        <Route path="/ai/chatbot" element={<ChatbotPage />} />
        <Route path="/ai/crowd-prediction" element={<CrowdPredictionPage />} />
        <Route path="/ai/parking-prediction" element={<ParkingPredictionPage />} />
        <Route path="/ai/recommendations" element={<RecommendationsPage />} />

        {/* Authenticated-only, but still within the public layout */}
        <Route element={<ProtectedRoute />}>
          <Route path="/temples/register" element={<TempleRegister />} />
          <Route path="/temples/:id/edit" element={<TempleEdit />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Auth pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Dashboard (protected, role-aware) */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardOverview />} />

          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route path="/dashboard/admin/users" element={<ManageUsers />} />
            <Route path="/dashboard/admin/temples" element={<ManageTemples />} />
            <Route path="/dashboard/admin/approvals" element={<PendingApprovals />} />
            <Route path="/ai/heatmap" element={<HeatmapPage />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={["temple_owner", "admin"]} />}>
            <Route path="/dashboard/owner/temples" element={<MyTemples />} />
            <Route path="/dashboard/owner/gallery" element={<GalleryManager />} />
            <Route path="/dashboard/owner/daily-data" element={<DailyDataUpload />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={["visitor", "admin", "temple_owner"]} />}>
            <Route path="/dashboard/visitor/favorites" element={<Favorites />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}