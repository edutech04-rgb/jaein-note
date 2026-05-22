"use client";

import { useRef, useState } from "react";

interface Props {
  image: File | null;
  preview: string | null;
  onImageChange: (file: File, preview: string) => void;
  onImageRemove: () => void;
}

export default function ImageUploader({ image, preview, onImageChange, onImageRemove }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    onImageChange(file, url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  if (preview) {
    return (
      <div className="relative group w-full">
        <img
          src={preview}
          alt="업로드된 문제"
          className="w-full max-h-80 object-contain rounded-2xl border-2 border-white/30 shadow-lg"
        />
        <button
          onClick={onImageRemove}
          className="absolute top-3 right-3 bg-white/90 rounded-full w-8 h-8 flex items-center justify-center text-blue-600 hover:text-red-500 shadow transition-colors font-bold"
        >
          ✕
        </button>
        <p className="mt-2 text-xs text-blue-200 text-center">{image?.name}</p>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`w-full border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 ${
        dragging
          ? "border-white bg-white/20"
          : "border-white/40 hover:border-white/70 bg-white/10 hover:bg-white/15"
      }`}
    >
      <div className="text-5xl mb-4">📷</div>
      <p className="text-white font-semibold">문제 사진을 여기에 드래그하거나 클릭하여 업로드</p>
      <p className="text-blue-200 text-sm mt-1">JPG, PNG, WEBP 지원</p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
}
