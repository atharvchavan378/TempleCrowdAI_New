/**
 * Temple edit page: loads the existing temple, pre-fills TempleForm,
 * and submits partial updates.
 */

import { useNavigate, useParams } from "react-router-dom";
import { TempleForm } from "@/components/temple/TempleForm";
import { Spinner } from "@/components/ui/Spinner";
import { useTemple, useUpdateTemple } from "@/hooks/queries/useTemples";
import { extractErrorMessage } from "@/api/axiosClient";
import { toast } from "@/utils/toast";
import type { TempleFormValues } from "@/types/temple";

export default function TempleEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: temple, isLoading } = useTemple(id);
  const updateMutation = useUpdateTemple(id ?? "");

  if (isLoading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!temple) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center text-gray-500">Temple not found</div>
    );
  }

  const handleSubmit = async (values: TempleFormValues) => {
    try {
      await updateMutation.mutateAsync(values);
      toast.success("Temple updated successfully");
      navigate(`/temples/${temple.id}`);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
        Edit {temple.temple_name}
      </h1>
      <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
        Update your temple's information below.
      </p>

      <div className="mt-8">
        <TempleForm
          defaultValues={temple}
          onSubmit={handleSubmit}
          isSubmitting={updateMutation.isPending}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
}
