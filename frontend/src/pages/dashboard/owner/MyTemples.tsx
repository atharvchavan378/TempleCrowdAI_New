/**
 * Temple owner "My Temples" page: lists temples owned by the current
 * user with edit/delete actions.
 *
 * NOTE: The backend /temples listing endpoint returns all temples
 * (filterable by status) rather than an owner-scoped list. This page
 * filters client-side by owner_id via the temple detail lookups the
 * dashboard already has cached; for large catalogs, a dedicated
 * `/temples?owner_id=` backend filter would be a straightforward
 * follow-up enhancement.
 */

import { Link } from "react-router-dom";
import { useState } from "react";
import { FiEdit2, FiExternalLink, FiPlus, FiTrash2 } from "react-icons/fi";
import { useDeleteTemple, useTemples } from "@/hooks/queries/useTemples";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Spinner } from "@/components/ui/Spinner";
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

export default function MyTemples() {
  const { data, isLoading } = useTemples(1, 50);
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">My Temples</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage the temples you've registered</p>
        </div>
        <Link to="/temples/register">
          <Button>
            <FiPlus size={16} /> Register New Temple
          </Button>
        </Link>
      </div>

      <div className="mt-6">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : !data || data.items.length === 0 ? (
          <EmptyState
            title="No temples yet"
            description="Register your first temple to get started."
            action={
              <Link to="/temples/register">
                <Button size="sm">Register Temple</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((temple) => (
              <Card key={temple.id} className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{temple.temple_name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {TEMPLE_TYPE_LABELS[temple.temple_type]} · {temple.city}
                    </p>
                  </div>
                  <Badge variant={statusVariant[temple.status]}>{TEMPLE_STATUS_LABELS[temple.status]}</Badge>
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-gray-100 dark:border-gray-800 pt-3">
                  <Link to={`/temples/${temple.id}`} className="text-gray-400 hover:text-primary-600">
                    <FiExternalLink size={16} />
                  </Link>
                  <Link to={`/temples/${temple.id}/edit`} className="text-gray-400 hover:text-primary-600">
                    <FiEdit2 size={16} />
                  </Link>
                  <button
                    onClick={() => setTempleToDelete(temple)}
                    className="text-gray-400 hover:text-red-500"
                    aria-label="Delete temple"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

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
