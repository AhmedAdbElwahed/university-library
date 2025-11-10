"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import config from "@/lib/config";

interface Props {
  type: "image" | "video";
  accept: string;
  placeholder: string;
  folder: string;
  variant: "dark" | "light";
  onFileChange: (filePath: string) => void;
  value?: string;
}

// // Helper to generate Imgproxy URL
// const getImgproxyUrl = (imageUrl: string) => {
//   const baseUrl = config.env.imgproxyEndpoint; // e.g. "http://localhost:8080"
//   return `${baseUrl}/insecure/rs:fill:500:300/plain/local://${imageUrl}`;
// };

const FileUpload = ({
  type,
  accept,
  placeholder,
  folder,
  variant,
  onFileChange,
  value,
}: Props) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(value ?? null);
  const [progress, setProgress] = useState(0);

  const styles = {
    button:
      variant === "dark"
        ? "bg-dark-300"
        : "bg-light-600 border-gray-100 border",
    placeholder: variant === "dark" ? "text-light-100" : "text-slate-500",
    text: variant === "dark" ? "text-light-100" : "text-dark-400",
  };

  const onValidate = (file: File) => {
    const maxSize = type === "image" ? 2 : 50;
    if (file.size > maxSize * 1024 * 1024) {
      toast.error("File too large", {
        description: `Maximum ${maxSize}MB allowed.`,
        richColors: true,
      });

      return false;
    }
    return true;
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onValidate(file)) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    try {
      setProgress(10);
      console.log("hello: ", process.env.API_ENDPOINT);
      const res = await fetch(`${config.env.apiEndpoint}/api/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setProgress(100);
      setFileUrl(data.fileUrl);
      onFileChange(data.fileUrl);
      console.log("fileUrl: ", fileUrl);

      toast.success(`${type} uploaded successfully`, {
        description: data.fileUrl,
        richColors: true,
      });
    } catch (error: any) {
      toast.error(`${type} upload failed`, {
        description: error.message,
        richColors: true,
      });
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleUpload}
      />

      <button
        className={cn("upload-btn", styles.button)}
        onClick={(e) => {
          e.preventDefault();
          fileInputRef.current?.click();
        }}
      >
        <Image
          src="/icons/upload.svg"
          alt="upload-icon"
          width={20}
          height={20}
          className="object-contain"
        />
        <p className={cn("text-base", styles.placeholder)}>{placeholder}</p>
        {fileUrl && (
          <p className={cn("upload-filename", styles.text)}>{fileUrl}</p>
        )}
      </button>

      {progress > 0 && progress < 100 && (
        <div className="w-full bg-green-200 rounded-full">
          <div
            className="bg-green-600 text-white text-sm rounded-full px-2 py-1"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>
      )}

      {fileUrl && type === "image" && (
        <Image
          src={fileUrl}
          alt="Uploaded"
          width={500}
          height={300}
          className="rounded-xl object-cover"
        />
      )}
    </div>
  );
};

export default FileUpload;
