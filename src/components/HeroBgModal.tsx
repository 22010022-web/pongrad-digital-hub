"use client";

import { useEffect, useRef, useState } from "react";
import {
  Image as ImageIcon,
  ImageOff,
  Loader2,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { DEFAULT_HERO_BACKGROUND } from "@/data/schoolData";
import type {
  HeroBackgroundConfig,
  HeroBgPosition,
  HubSlide,
} from "@/types/hub";

interface HeroBgModalProps {
  isOpen: boolean;
  currentConfig: HeroBackgroundConfig;
  slides: HubSlide[];
  isSaving: boolean;
  onClose: () => void;
  onSave: (config: HeroBackgroundConfig) => Promise<void>;
}

const POSITION_OPTIONS: { value: HeroBgPosition; label: string }[] = [
  { value: "top", label: "เน้นส่วนบน" },
  { value: "center", label: "กึ่งกลาง" },
  { value: "bottom", label: "เน้นส่วนล่าง" },
];

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ไฟล์นี้ไม่ใช่รูปภาพที่รองรับ"));
      img.onload = () => {
        const maxWidth = 1600;
        const maxHeight = 1000;
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("ไม่สามารถประมวลผลรูปภาพได้"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/webp", 0.78);
        if (dataUrl.startsWith("data:image/webp")) {
          resolve(dataUrl);
        } else {
          resolve(canvas.toDataURL("image/jpeg", 0.8));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function HeroBgModal({
  isOpen,
  currentConfig,
  slides,
  isSaving,
  onClose,
  onSave,
}: HeroBgModalProps) {
  const [imageUrl, setImageUrl] = useState(currentConfig.image_url);
  const [opacity, setOpacity] = useState(currentConfig.opacity);
  const [position, setPosition] = useState<HeroBgPosition>(
    currentConfig.position
  );
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setImageUrl(currentConfig.image_url);
    setOpacity(currentConfig.opacity);
    setPosition(currentConfig.position);
    setUploadError(null);
  }, [isOpen, currentConfig]);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("กรุณาเลือกไฟล์รูปภาพ (JPG, PNG, WebP)");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setUploadError("ไฟล์รูปภาพต้องมีขนาดไม่เกิน 15 MB");
      return;
    }

    setUploadError(null);
    setIsProcessingFile(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      setImageUrl(compressed);
      if (opacity === 0) {
        setOpacity(DEFAULT_HERO_BACKGROUND.opacity);
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ"
      );
    } finally {
      setIsProcessingFile(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({
      image_url: imageUrl.trim(),
      opacity: Math.max(0, Math.min(0.65, Number(opacity) || 0)),
      position,
    });
  };

  const opacityPercent = Math.round(opacity * 100);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-center min-h-screen px-4 py-8 text-center">
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        <div className="relative inline-block w-full max-w-xl p-6 text-left bg-white shadow-2xl rounded-3xl border border-purple-100">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <ImageIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-800">
                  ตั้งค่าภาพพื้นหลังส่วนหัวเว็บ (Hero)
                </h3>
                <p className="text-xs text-slate-500">
                  ใส่ภาพจางๆ สื่อถึงโรงเรียนวัดโป่งแรดฯ ปรับความชัดและตำแหน่งได้ทันที
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Live Preview */}
            <div>
              <span className="block text-xs font-heading font-medium text-slate-700 mb-1.5">
                ตัวอย่างการแสดงผลจริง
              </span>
              <div className="relative h-40 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-950 via-purple-800 to-pink-700 border border-purple-200 shadow-inner flex flex-col items-center justify-center text-center px-4">
                {imageUrl.trim() && opacity > 0 && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageUrl.trim()}
                      alt="ตัวอย่างภาพพื้นหลัง"
                      style={{
                        opacity,
                        objectPosition: position,
                      }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-purple-950/35 via-purple-900/20 to-purple-950/45 pointer-events-none" />
                  </>
                )}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-white/95 p-1 shadow mb-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/school-logo.png"
                      alt="ตราโรงเรียน"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="font-heading text-base font-bold text-white drop-shadow">
                    โรงเรียนวัดโป่งแรด{" "}
                    <span className="text-pink-200">(ปคุณวิทยาคาร)</span>
                  </p>
                  <p className="text-[11px] text-pink-100/95 mt-0.5">
                    ปณิธานสูงสุดของโรงเรียน: “สร้างคนดีเหนือสิ่งอื่นใด”
                  </p>
                </div>
              </div>
            </div>

            {/* Upload + Clear actions */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                disabled={isProcessingFile || isSaving}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-heading font-semibold text-white bg-purple-700 hover:bg-purple-800 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {isProcessingFile ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5 text-pink-200" />
                )}
                <span>อัปโหลดรูปจากเครื่อง</span>
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={() => {
                  setImageUrl(DEFAULT_HERO_BACKGROUND.image_url);
                  setOpacity(DEFAULT_HERO_BACKGROUND.opacity);
                  setPosition(DEFAULT_HERO_BACKGROUND.position);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-heading font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ค่าเริ่มต้น</span>
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={() => setImageUrl("")}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-heading font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/70 transition-colors cursor-pointer"
              >
                <ImageOff className="w-3.5 h-3.5" />
                <span>ไม่ใช้ภาพพื้นหลัง</span>
              </button>
            </div>

            {uploadError && (
              <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {uploadError}
              </p>
            )}

            {/* Quick pick from existing slides */}
            {slides.length > 0 && (
              <div>
                <span className="block text-xs font-heading font-medium text-slate-700 mb-1.5">
                  หรือเลือกจากภาพโรงเรียนที่มีอยู่แล้ว
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {slides.slice(0, 4).map((slide) => {
                    const selected = imageUrl.trim() === slide.image_url;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          setImageUrl(slide.image_url);
                          if (opacity === 0) {
                            setOpacity(DEFAULT_HERO_BACKGROUND.opacity);
                          }
                        }}
                        className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          selected
                            ? "border-purple-600 ring-2 ring-purple-300"
                            : "border-slate-200 hover:border-purple-300 opacity-80 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={slide.image_url}
                          alt={slide.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] text-white font-heading truncate text-left">
                          {slide.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Image URL Input */}
            <div>
              <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                ลิงก์รูปภาพ (Image URL)
              </label>
              <input
                type="text"
                value={imageUrl.startsWith("data:") ? "" : imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder={
                  imageUrl.startsWith("data:")
                    ? "ใช้รูปที่อัปโหลดจากเครื่องแล้ว (หรือวาง URL ใหม่เพื่อแทนที่)"
                    : "https://... หรือ /images/slides/slide-campus.jpg"
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>

            {/* Opacity & Position */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-heading font-medium text-slate-700">
                    ความชัดของภาพพื้นหลัง
                  </label>
                  <span className="text-xs font-heading font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
                    {opacityPercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={Math.max(5, Math.min(60, opacityPercent))}
                  onChange={(e) => setOpacity(Number(e.target.value) / 100)}
                  className="w-full accent-purple-700 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>จางมาก (5%)</span>
                  <span>แนะนำ 20–25%</span>
                  <span>ชัด (60%)</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1.5">
                  ตำแหน่งภาพ (โฟกัส)
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {POSITION_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPosition(opt.value)}
                      className={`py-2 px-2 rounded-xl text-xs font-heading font-medium border transition-colors cursor-pointer ${
                        position === opt.value
                          ? "bg-purple-700 text-white border-purple-700 shadow-sm"
                          : "bg-white text-slate-600 border-slate-200 hover:border-purple-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
              <button
                onClick={onClose}
                type="button"
                disabled={isSaving}
                className="px-4 py-2 rounded-xl text-sm font-heading font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                disabled={isSaving || isProcessingFile}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-heading font-medium text-white bg-gradient-to-r from-purple-800 to-pink-600 hover:brightness-110 shadow-md disabled:opacity-60 cursor-pointer"
              >
                {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>บันทึกภาพพื้นหลัง</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
