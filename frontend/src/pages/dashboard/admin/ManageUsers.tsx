/**
 * Admin "Manage Users" page: list users, change roles, activate /
 * deactivate accounts, and delete users.
 */

import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import {
  useAdminUsers,
  useDeleteUser,
  useUpdateUserRole,
  useUpdateUserStatus,
} from "@/hooks/queries/useAdmin";
import { usePagination } from "@/hooks/usePagination";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import { Spinner } from "@/components/ui/Spinner";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Pagination } from "@/components/common/Pagination";
import { EmptyState } from "@/components/common/EmptyState";
import { USER_ROLE_LABELS } from "@/config/constants";
import { formatDate } from "@/utils/formatters";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";
import type { User, UserRole } from "@/types/auth";

export default function ManageUsers() {
  const { page, pageSize, setPage } = usePagination(1, 10);
  const { data, isLoading } = useAdminUsers(page, pageSize);
  const updateRoleMutation = useUpdateUserRole();
  const updateStatusMutation = useUpdateUserStatus();
  const deleteMutation = useDeleteUser();
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const handleRoleChange = async (userId: number, role: UserRole) => {
    try {
      await updateRoleMutation.mutateAsync({ userId, role });
      toast.success("User role updated");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  const handleStatusToggle = async (user: User) => {
    try {
      await updateStatusMutation.mutateAsync({ userId: user.id, isActive: !user.is_active });
      toast.success(`User ${user.is_active ? "deactivated" : "activated"}`);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  const handleDelete = async () => {
    if (!userToDelete) return;
    try {
      await deleteMutation.mutateAsync(userToDelete.id);
      toast.success("User deleted");
      setUserToDelete(null);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Manage Users</h1>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        View, promote, deactivate, or remove platform users
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="p-8">
            <EmptyState title="No users found" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-100 dark:border-gray-800 text-xs uppercase text-gray-400">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Joined</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.items.map((user) => (
                  <tr key={user.id}>
                    <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-gray-100">{user.full_name}</td>
                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">{user.email}</td>
                    <td className="px-5 py-3.5">
                      <Select
                        options={Object.entries(USER_ROLE_LABELS).map(([value, label]) => ({ value, label }))}
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                        className="!py-1.5 text-xs"
                      />
                    </td>
                    <td className="px-5 py-3.5">
                      <button onClick={() => handleStatusToggle(user)}>
                        <Badge variant={user.is_active ? "success" : "danger"}>
                          {user.is_active ? "Active" : "Inactive"}
                        </Badge>
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-gray-400">{formatDate(user.created_at)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => setUserToDelete(user)}
                        className="text-gray-400 hover:text-red-500"
                        aria-label="Delete user"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {data && (
        <div className="mt-6">
          <Pagination page={page} totalPages={data.meta.total_pages} onPageChange={setPage} />
        </div>
      )}

      <Modal isOpen={Boolean(userToDelete)} onClose={() => setUserToDelete(null)} title="Delete User" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Are you sure you want to delete <strong>{userToDelete?.full_name}</strong>? Their temples
          will also be removed.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setUserToDelete(null)}>
            Cancel
          </Button>
          <Button variant="danger" isLoading={deleteMutation.isPending} onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
