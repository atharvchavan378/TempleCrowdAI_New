/**
 * Temple owner gallery manager: pick one of your temples, then upload
 * or review its gallery images.
 */

import { useMemo, useState } from "react";
import { FiImage } from "react-icons/fi";
import { useTemple, useTemples } from "@/hooks/queries/useTemples";
import { useUploadTempleGallery } from "@/hooks/queries/useUploads";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { ImageUploader } from "@/components/common/ImageUploader";
import { TempleGallery } from "@/components/temple/TempleGallery";
import { EmptyState } from "@/components/common/EmptyState";
import { toast } from "@/utils/toast";
import { extractErrorMessage } from "@/api/axiosClient";

export default function GalleryManager() {
  const { data: temples, isLoading: isTemplesLoading } = useTemples(1, 50);
  const [selectedId, setSelectedId] = useState<string>("");
  const { data: temple } = useTemple(selectedId || undefined);
  const uploadMutation = useUploadTempleGallery(selectedId || 0);
  const [files, setFiles] = useState<File[]>([]);

  const options = useMemo(
    () => (temples?.items ?? []).map((t) => ({ value: String(t.id), label: t.temple_name })),
    [temples]
  );

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Select at least one image to upload");
      return;
    }
    try {
      await uploadMutation.mutateAsync(files);
      toast.success("Gallery updated");
      setFiles([]);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Gallery Manager</h1>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Upload and manage photo galleries for your temples
      </p>

      <div className="mt-6 max-w-sm">
        {isTemplesLoading ? (
          <Spinner />
        ) : (
          <Select
            label="Select Temple"
            placeholder="Choose a temple"
            options={options}
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
          />
        )}
      </div>

      {selectedId ? (
        <div className="mt-8 space-y-6">
          <Card className="p-6">
            <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">Upload New Images</p>
            <ImageUploader multiple onFilesSelected={setFiles} />
            <Button className="mt-4" onClick={handleUpload} isLoading={uploadMutation.isPending}>
              Upload to Gallery
            </Button>
          </Card>

          <div>
            <p className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">Current Gallery</p>
            <TempleGallery images={temple?.gallery_images ?? []} />
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState icon={<FiImage size={24} />} title="Select a temple to manage its gallery" />
        </div>
      )}
    </div>
  );
}
