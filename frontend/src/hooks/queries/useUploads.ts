/**
 * React Query mutation hooks for temple image uploads.
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadService } from "@/services/uploadService";

export function useUploadTempleImage(templeId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) =>
      uploadService.uploadTempleImage(templeId, file),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["temples", "detail", templeId],
      });
    },
  });
}

export function useUploadTempleGallery(templeId: number) {
  const queryClient = useQueryClient();

  
return useMutation({
    mutationFn: (files: File[]) =>
      uploadService.uploadGallery(templeId, files),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["temples", "detail", templeId],
      });
    },
  });
}