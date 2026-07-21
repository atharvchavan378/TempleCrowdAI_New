/**
 * Admin "Pending Approvals" page: review, approve, or reject temples
 * awaiting moderation.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiExternalLink, FiX } from "react-icons/fi";
import { useApproveTemple, useRejectTemple } from "@/hooks/queries/useAdmin";
import { useTemples } from "@/hooks/queries/useTemples";
import { usePagination } from "@/hooks/usePagination";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TextArea } from "@/components/ui/TextArea";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/common/EmptyState";
import { Pagination } from "@/components/common/Pagination";
import { TEMPLE_TYPE_LABELS } from "@/config/constants";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";
import type { TempleListItem } from "@/types/temple";

export default function PendingApprovals() {
  const { page, pageSize, setPage } = usePagination(1, 10);
  const { data, isLoading } = useTemples(page, pageSize, "pending");
  const approveMutation = useApproveTemple();
  const rejectMutation = useRejectTemple();
  const [templeToReject, setTempleToReject] = useState<TempleListItem | null>(null);
  const [reason, setReason] = useState("");

  const handleApprove = async (templeId: number) => {
    try {
      await approveMutation.mutateAsync(templeId);
      toast.success("Temple approved and published");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  const handleReject = async () => {
    if (!templeToReject || !reason.trim()) {
      toast.error("Please provide a rejection reason");
      return;
    }
    try {
      await rejectMutation.mutateAsync({ templeId: templeToReject.id, reason: reason.trim() });
      toast.success("Temple rejected");
      setTempleToReject(null);
      setReason("");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Pending Approvals</h1>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Review new temple submissions before they go live
      </p>

      <div className="mt-6">
        {isLoading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" />
          </div>
        ) : !data || data.items.length === 0 ? (
          <EmptyState title="No pending temples" description="You're all caught up!" />
        ) : (
          <div className="space-y-4">
            {data.items.map((temple) => (
              <Card key={temple.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{temple.temple_name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {TEMPLE_TYPE_LABELS[temple.temple_type]} · {temple.city}, {temple.state}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link to={`/temples/${temple.id}`} className="text-gray-400 hover:text-primary-600">
                    <FiExternalLink size={18} />
                  </Link>
                  <Button size="sm" onClick={() => handleApprove(temple.id)} isLoading={approveMutation.isPending}>
                    <FiCheck size={14} /> Approve
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => setTempleToReject(temple)}>
                    <FiX size={14} /> Reject
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {data && (
        <div className="mt-6">
          <Pagination page={page} totalPages={data.meta.total_pages} onPageChange={setPage} />
        </div>
      )}

      <Modal
        isOpen={Boolean(templeToReject)}
        onClose={() => setTempleToReject(null)}
        title={`Reject ${templeToReject?.temple_name ?? ""}`}
        size="sm"
      >
        <TextArea
          label="Rejection Reason"
          placeholder="Explain why this temple submission is being rejected"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setTempleToReject(null)}>
            Cancel
          </Button>
          <Button variant="danger" isLoading={rejectMutation.isPending} onClick={handleReject}>
            Reject Temple
          </Button>
        </div>
      </Modal>
    </div>
  );
}
