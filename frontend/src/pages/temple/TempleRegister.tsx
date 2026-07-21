/**
 * Temple registration page: full TempleForm plus an image uploader for
 * the primary image and gallery, shown after the temple is created.
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TempleForm } from "@/components/temple/TempleForm";
import { ImageUploader } from "@/components/common/ImageUploader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useCreateTemple } from "@/hooks/queries/useTemples";
import { useUploadTempleGallery, useUploadTempleImage } from "@/hooks/queries/useUploads";
import { extractErrorMessage } from "@/api/axiosClient";
import { toast } from "@/utils/toast";
import type { TempleFormValues } from "@/types/temple";

export default function TempleRegister() {
  const navigate = useNavigate();
  const createMutation = useCreateTemple();
  const [createdTempleId, setCreatedTempleId] = useState<number | null>(null);
  const [primaryFile, setPrimaryFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);

  const uploadImageMutation = useUploadTempleImage(createdTempleId ?? 0);
  const uploadGalleryMutation = useUploadTempleGallery(createdTempleId ?? 0);

  const handleSubmit = async (values: TempleFormValues) => {
    try {
      const temple = await createMutation.mutateAsync(values);
      setCreatedTempleId(temple.id);
      toast.success("Temple registered! Now add photos and submit for review.");
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  const handleFinish = async () => {
    try {
      if (createdTempleId && primaryFile) {
        await uploadImageMutation.mutateAsync(primaryFile);
      }
      if (createdTempleId && galleryFiles.length > 0) {
        await uploadGalleryMutation.mutateAsync(galleryFiles);
      }
      toast.success("Temple submitted for admin review!");
      navigate(`/temples/${createdTempleId}`);
    } catch (error) {
      toast.error(extractErrorMessage(error));
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
        Register Your Temple
      </h1>
      <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
        Fill in complete and accurate details. Your listing will be reviewed by our admin team
        before going live.
      </p>

      <div className="mt-8">
        {!createdTempleId ? (
          <TempleForm onSubmit={handleSubmit} isSubmitting={createMutation.isPending} />
        ) : (
          <Card className="p-6">
            <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-100">
              Add Photos
            </h3>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Upload a primary display image and gallery photos for your temple.
            </p>

            <div className="space-y-6">
              <div>
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Primary Image
                </p>
                <ImageUploader onFilesSelected={(files) => setPrimaryFile(files[0] ?? null)} />
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  Gallery Images
                </p>
                <ImageUploader multiple onFilesSelected={setGalleryFiles} />
              </div>

              <Button
                fullWidth
                size="lg"
                onClick={handleFinish}
                isLoading={uploadImageMutation.isPending || uploadGalleryMutation.isPending}
              >
                Finish Registration
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
