/**
 * Drag-and-drop / click-to-browse image uploader with live preview
 * thumbnails, used by the temple registration form and gallery manager.
 */

import { useCallback, useRef, useState, type DragEvent } from "react";
import { FiUploadCloud, FiX } from "react-icons/fi";
import { cn } from "@/utils/cn";

interface ImageUploaderProps {
  multiple?: boolean;
  onFilesSelected: (files: File[]) => void;
  maxSizeMb?: number;
  accept?: string;
}

interface PreviewFile {
  file: File;
  url: string;
}

export function ImageUploader({
  multiple = false,
  onFilesSelected,
  maxSizeMb = 10,
  accept = "image/jpeg,image/png,image/webp",
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previews, setPreviews] = useState<PreviewFile[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;
      const validFiles: File[] = [];
      const newPreviews: PreviewFile[] = [];

      Array.from(fileList).forEach((file) => {
        if (file.size > maxSizeMb * 1024 * 1024) return;
        validFiles.push(file);
        newPreviews.push({ file, url: URL.createObjectURL(file) });
      });

      setPreviews((prev) => (multiple ? [...prev, ...newPreviews] : newPreviews));
      onFilesSelected(validFiles);
    },
    [maxSizeMb, multiple, onFilesSelected]
  );

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    processFiles(event.dataTransfer.files);
  };

  const removePreview = (index: number) => {
    setPreviews((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      onFilesSelected(updated.map((p) => p.file));
      return updated;
    });
  };

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition-colors",
          isDragging
            ? "border-primary-500 bg-primary-50 dark:bg-primary-500/10"
            : "border-gray-300 dark:border-gray-700 hover:border-primary-400"
        )}
      >
        <FiUploadCloud size={32} className="text-primary-500" />
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Drag &amp; drop {multiple ? "images" : "an image"} here, or click to browse
        </p>
        <p className="text-xs text-gray-400">
          JPG, PNG or WEBP up to {maxSizeMb}MB {multiple && "each"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(event) => processFiles(event.target.files)}
        />
      </div>

      {previews.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
          {previews.map((preview, index) => (
            <div key={preview.url} className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700">
              <img src={preview.url} alt={`Preview ${index + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  removePreview(index);
                }}
                className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
                aria-label="Remove image"
              >
                <FiX size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
