/**
 * Admin "Manage Temples" page: full listing of all temples regardless
 * of status, with quick access to view/delete.
 */

import { Link } from "react-router-dom";
import { FiExternalLink, FiTrash2 } from "react-icons/fi";
import { useState } from "react";
import { useDeleteTemple, useTemples } from "@/hooks/queries/useTemples";
import { usePagination } from "@/hooks/usePagination";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Pagination } from "@/components/common/Pagination";
import { EmptyState } from "@/components/common/EmptyState";
import { TEMPLE_STATUS_LABELS, TEMPLE_TYPE_LABELS } from "@/config/constants";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";
import type { TempleListItem } from "@/types/temple";

const statusVariant: Record<string, "success" | "warning" | "danger"> = {
  verified: "success",
  pending: "warning",
  rejected: "danger",
};

export default function ManageTemples() {
  const { page, pageSize, setPage } = usePagination(1, 10);
  const { data, isLoading } = useTemples(page, pageSize);
  const deleteMutation = useDeleteTemple();
  const [templeToDelete, setTempleToDelete] = useState<TempleListItem | null>(null);

  const handleDelete = async () => {
    if (!templeToDelete) return;
    try {
      await deleteMutation.mutateAsync(templeToDelete.id);
      toast.success("Temple deleted");
      setTempleToDelete(null);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Manage Temples</h1>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">All registered temples on the platform</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="p-8">
            <EmptyState title="No temples found" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-100 dark:border-gray-800 text-xs uppercase text-gray-400">
                <tr>
                  <th className="px-5 py-3">Temple</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Location</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.items.map((temple) => (
                  <tr key={temple.id}>
                    <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-gray-100">{temple.temple_name}</td>
                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">
                      {TEMPLE_TYPE_LABELS[temple.temple_type]}
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 dark:text-gray-400">
                      {temple.city}, {temple.state}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant={statusVariant[temple.status]}>{TEMPLE_STATUS_LABELS[temple.status]}</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <Link to={`/temples/${temple.id}`} className="text-gray-400 hover:text-primary-600">
                          <FiExternalLink size={16} />
                        </Link>
                        <button
                          onClick={() => setTempleToDelete(temple)}
                          className="text-gray-400 hover:text-red-500"
                          aria-label="Delete temple"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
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

      <Modal isOpen={Boolean(templeToDelete)} onClose={() => setTempleToDelete(null)} title="Delete Temple" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Are you sure you want to delete <strong>{templeToDelete?.temple_name}</strong>?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setTempleToDelete(null)}>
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
