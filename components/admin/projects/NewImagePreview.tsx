import { useEffect, useState } from "react";

type NewImagePreviewProps = {
  file: File;
  onRemove: () => void;
};

export default function NewImagePreview({
  file,
  onRemove,
}: NewImagePreviewProps) {
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl border bg-gray-100">
      {preview && (
        <img
          src={preview}
          alt={file.name}
          className="h-full w-full object-cover"
        />
      )}

      <button
        type="button"
        onClick={onRemove}
        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow transition group-hover:opacity-100"
      >
        ×
      </button>
    </div>
  );
}
