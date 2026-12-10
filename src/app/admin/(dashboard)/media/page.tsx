"use client";



import React, { useState } from "react";
import Image from "next/image";
import { AdminSelect, AdminSelectOption } from "@/components/admin/AdminSelect";

interface UploadedMedia {
  url: string;
  publicId: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  uploadedAt: string;
}

export default function AdminMediaPage() {
  const [mediaList, setMediaList] = useState<UploadedMedia[]>([]);
  const [uploadType, setUploadType] = useState<"content" | "covers" | "thumbnails">("content");
  const [altText, setAltText] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", uploadType);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Upload failed");
        setIsUploading(false);
        return;
      }

      const newMedia: UploadedMedia = {
        url: data.url,
        publicId: data.publicId,
        format: data.format,
        width: data.width,
        height: data.height,
        bytes: data.bytes,
        uploadedAt: new Date().toLocaleTimeString(),
      };

      setMediaList((prev) => [newMedia, ...prev]);
      e.target.value = "";
    } catch {
      setError("An unexpected network error occurred while uploading.");
    } finally {
      setIsUploading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const destinationFolderOptions: AdminSelectOption<"content" | "covers" | "thumbnails">[] = [
    {
      value: "content",
      label: "Article Images",
      description: "the-language-landscape/blogs/content — Embedded article assets",
      badge: "content",
      badgeColor: "bg-[#000000]/10 text-[#000000]",
    },
    {
      value: "covers",
      label: "Cover Images",
      description: "the-language-landscape/blogs/covers — Hero banner assets",
      badge: "covers",
      badgeColor: "bg-[#A58B64]/15 text-[#78613D]",
    },
    {
      value: "thumbnails",
      label: "Thumbnails",
      description: "the-language-landscape/blogs/thumbnails — Compact card previews",
      badge: "thumbnails",
      badgeColor: "bg-[#788477]/15 text-[#465345]",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E6E0D5] pb-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#000000]">
          Asset Management
        </span>
        <h1 className="mt-1 font-serif text-3xl font-normal tracking-tight text-[#292624]">
          Cloudinary Media Library
        </h1>
        <p className="mt-1 text-sm text-[#81766C]">
          Upload, preview and copy image links directly for Markdown articles and covers.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-sm border border-[#000000]/30 bg-[#000000]/10 p-4 text-xs text-[#781E24]"
        >
          <span>{error}</span>
        </div>
      )}

      {/* Upload Zone */}
      <div className="rounded-sm border border-[#E6E0D5] bg-[#FBFAF6] p-6 shadow-sm sm:p-8">
        <h2 className="font-serif text-xl font-normal text-[#292624]">
          Upload Media Asset
        </h2>
        <p className="mt-1 text-xs text-[#81766C]">
          Accepted formats: JPEG, PNG, WebP, AVIF. Max file size: 5MB.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <AdminSelect<"content" | "covers" | "thumbnails">
              label="Destination Folder"
              value={uploadType}
              onChange={(val) => setUploadType(val)}
              options={destinationFolderOptions}
              size="md"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#514A45]">
              Optional Alt Description
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="e.g. Students in a French cultural workshop"
              className="w-full rounded-sm border border-[#D9CFC2] bg-white px-3 py-2 text-xs text-[#292624] outline-none focus:border-[#000000]"
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-sm border-2 border-dashed border-[#D9CFC2] bg-white p-8 text-center transition-colors hover:border-[#000000] hover:bg-[#F8F5EF]/50">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#292624]">
              {isUploading ? "Uploading to Cloudinary..." : "Choose Image or Drag & Drop"}
            </span>
            <span className="mt-1 text-[11px] text-[#81766C]">
              Optimized automatically with fetch_format and quality auto
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFileUpload}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Uploaded Gallery in Current Session */}
      <div className="space-y-4">
        <h2 className="font-serif text-xl font-normal text-[#292624]">
          Recent Uploads ({mediaList.length})
        </h2>

        {mediaList.length === 0 ? (
          <div className="rounded-sm border border-[#E6E0D5] bg-[#FBFAF6] p-10 text-center text-xs text-[#81766C]">
            No images uploaded in this session yet. Upload an asset above to copy its Markdown syntax.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mediaList.map((media, idx) => {
              const markdownSnippet = `![${altText || "Editorial Image"}](${media.url})`;
              const isCopied = copiedIndex === idx;

              return (
                <div
                  key={media.publicId}
                  className="overflow-hidden rounded-sm border border-[#E6E0D5] bg-[#FBFAF6] shadow-sm"
                >
                  <div className="relative aspect-video w-full bg-[#EFE9DF]">
                    <Image
                      src={media.url}
                      alt={media.publicId}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between text-[10px] text-[#81766C]">
                      <span className="font-body uppercase">{media.format} · {media.width}×{media.height}</span>
                      <span>{(media.bytes / 1024).toFixed(0)} KB</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(media.url, idx)}
                        className="flex-1 rounded-sm border border-[#E6E0D5] bg-white py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#292624] hover:border-[#000000] transition-colors"
                      >
                        {isCopied ? "URL Copied" : "Copy URL"}
                      </button>

                      <button
                        type="button"
                        onClick={() => copyToClipboard(markdownSnippet, idx)}
                        className="flex-1 inline-flex items-center justify-center gap-1 rounded-sm bg-[#000000] py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white hover:bg-[#92211F] transition-colors"
                      >
                        <span>{isCopied ? "Copied" : "Copy MD"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
