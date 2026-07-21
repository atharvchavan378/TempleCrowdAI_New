/**
 * React Query hooks for dashboard summary and admin operations.
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboardService";
import { adminService } from "@/services/adminService";
import type { UserRole } from "@/types/auth";

export function useDashboardSummary() {
  return useQuery({
    queryKey: ["dashboard", "summary"],
    queryFn: dashboardService.getSummary,
    refetchInterval: 60_000,
  });
}

export function useAdminUsers(page: number, pageSize: number) {
  return useQuery({
    queryKey: ["admin", "users", page, pageSize],
    queryFn: () => adminService.listUsers(page, pageSize),
  });
}

export function useApproveTemple() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (templeId: number | string) => adminService.approveTemple(templeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["temples"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

export function useRejectTemple() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ templeId, reason }: { templeId: number | string; reason: string }) =>
      adminService.rejectTemple(templeId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["temples"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, role }: { userId: number | string; role: UserRole }) =>
      adminService.updateUserRole(userId, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
}

export function useUpdateUserStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, isActive }: { userId: number | string; isActive: boolean }) =>
      adminService.updateUserStatus(userId, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: number | string) => adminService.deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}
