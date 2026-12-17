"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Loader2,
  Pause,
  Pencil,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { compressSlideImageToDataUrl } from "@/lib/imageUtils";
import type { HubSlide } from "@/types/hub";

export interface SlideFormValues {
  id?: string;
  title: string;
  subtitle: string;
  badge: string;
  image_url: string;
  sort_order: number;
}

interface SchoolShowcaseSliderProps {
  slides: HubSlide[];
  isAdminMode: boolean;
  isSaving: boolean;
  onSaveSlide: (values: SlideFormValues) => Promise<void>;
  onDeleteSlide: (slide: HubSlide) => void;
}

export function SchoolShowcaseSlider({
  slides,
  isAdminMode,
  isSaving,
  onSaveSlide,
  onDeleteSlide,
}: SchoolShowcaseSliderProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Admin modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<HubSlide | null>(null);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [badge, setBadge] = useState("กิจกรรมโรงเรียน");
  const [imageUrl, setImageUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(1);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const safeIdx = slides.length > 0 ? activeIdx % slides.length : 0;
  const currentSlide = slides[safeIdx];

  const goNext = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveIdx((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    if (!isPlaying || isHovered || lightboxOpen || slides.length <= 1) return;
    const timer = setInterval(goNext, 6000);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, lightboxOpen, slides.length, goNext]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, goNext, goPrev]);

  const openAddModal = () => {
    setEditingSlide(null);
    setTitle("");
    setSubtitle("");
    setBadge("กิจกรรมโรงเรียน");
    setImageUrl("");
    setUploadError(null);
    setSortOrder(
      slides.length > 0
        ? Math.max(...slides.map((s) => s.sort_order ?? 0)) + 1
        : 1
    );
    setModalOpen(true);
  };

  const openEditModal = (slide: HubSlide) => {
    setEditingSlide(slide);
    setTitle(slide.title);
    setSubtitle(slide.subtitle);
    setBadge(slide.badge || "กิจกรรมโรงเรียน");
    setImageUrl(slide.image_url);
    setUploadError(null);
    setSortOrder(slide.sort_order ?? 1);
    setModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (fileInputRef.current) fileInputRef.current.value = "";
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
    setIsUploadingFile(true);
    try {
      const compressed = await compressSlideImageToDataUrl(file);
      setImageUrl(compressed);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ"
      );
    } finally {
      setIsUploadingFile(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setUploadError("กรุณาอัปโหลดรูปภาพจากเครื่อง หรือวางลิงก์รูปภาพ");
      return;
    }
    await onSaveSlide({
      id: editingSlide?.id,
      title: title.trim(),
      subtitle: subtitle.trim(),
      badge: badge.trim() || "กิจกรรมโรงเรียน",
      image_url: imageUrl.trim(),
      sort_order: Number(sortOrder) || 1,
    });
    setModalOpen(false);
    setEditingSlide(null);
  };

  if (slides.length === 0 && !isAdminMode) return null;

  return (
    <section
      id="gallery"
      className="relative bg-white/30 dark:bg-transparent backdrop-blur-[2px] border-b border-purple-200/50 dark:border-white/10 py-12 sm:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-pink-50 text-pink-700 border border-pink-200 mb-2">
              <Images className="w-3.5 h-3.5" /> SCHOOL SHOWCASE
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              ภาพบรรยากาศและกิจกรรมโรงเรียน
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-1">
              ภาพความประทับใจ บรรยากาศการเรียนรู้ และวิถีพุทธของโรงเรียนวัดโป่งแรด
              (ปคุณวิทยาคาร)
            </p>
          </div>

          <div className="flex items-center gap-2">
            {slides.length > 1 && (
              <button
                onClick={() => setIsPlaying((p) => !p)}
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-medium bg-white text-slate-700 hover:text-purple-800 border border-slate-200 hover:border-purple-200 shadow-sm transition-all cursor-pointer"
                title={isPlaying ? "หยุดเล่นสไลด์อัตโนมัติ" : "เล่นสไลด์อัตโนมัติ"}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-purple-700" />
                    <span>หยุดสไลด์</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-pink-600" />
                    <span>เล่นสไลด์</span>
                  </>
                )}
              </button>
            )}

            {isAdminMode && (
              <button
                onClick={openAddModal}
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-heading font-medium text-white bg-gradient-to-r from-purple-700 to-pink-600 hover:brightness-110 shadow-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> เพิ่มภาพสไลด์
              </button>
            )}
          </div>
        </div>

        {/* Main Widescreen Slider */}
        {currentSlide ? (
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-950/15 border border-purple-200/70 bg-purple-950 group"
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              {slides.map((slide, idx) => {
                const active = idx === safeIdx;
                return (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      active ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slide.image_url}
                      alt={slide.title}
                      className={`w-full h-full object-cover transition-transform duration-[6500ms] ease-out ${
                        active ? "scale-105" : "scale-100"
                      }`}
                    />
                    {/* Rich purple-dark gradient overlay for legible Thai caption */}
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/30 to-transparent" />
                  </div>
                );
              })}

              {/* Top-Right Controls: Fullscreen + Admin Edit/Delete */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                {isAdminMode && (
                  <>
                    <button
                      onClick={() => openEditModal(currentSlide)}
                      type="button"
                      title="แก้ไขภาพสไลด์นี้"
                      className="p-2 rounded-xl bg-amber-500/90 hover:bg-amber-500 text-white backdrop-blur-md shadow-lg transition-all cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteSlide(currentSlide)}
                      type="button"
                      title="ลบภาพสไลด์นี้"
                      className="p-2 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white backdrop-blur-md shadow-lg transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  onClick={() => setLightboxOpen(true)}
                  type="button"
                  title="ดูภาพเต็มจอ"
                  className="p-2 rounded-xl bg-black/40 hover:bg-purple-700/90 text-white backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              {/* Prev / Next Arrows */}
              {slides.length > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    type="button"
                    aria-label="ภาพก่อนหน้า"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/35 hover:bg-purple-700/90 text-white backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goNext}
                    type="button"
                    aria-label="ภาพถัดไป"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/35 hover:bg-purple-700/90 text-white backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-heading font-semibold bg-pink-500/90 text-white shadow mb-2.5">
                    <Sparkles className="w-3 h-3" />
                    {currentSlide.badge}
                  </span>
                  <h3 className="font-heading text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-snug drop-shadow">
                    {currentSlide.title}
                  </h3>
                  {currentSlide.subtitle && (
                    <p className="text-xs sm:text-sm text-purple-100/95 mt-1.5 leading-relaxed line-clamp-2">
                      {currentSlide.subtitle}
                    </p>
                  )}
                </div>

                {/* Slide Counter + Dots */}
                {slides.length > 1 && (
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {slides.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveIdx(idx)}
                        type="button"
                        aria-label={`ไปยังภาพที่ ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === safeIdx
                            ? "w-8 bg-pink-400 shadow-sm shadow-pink-400/60"
                            : "w-2.5 bg-white/45 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Subtle Progress Bar */}
            {isPlaying && !isHovered && slides.length > 1 && (
              <div className="h-1 bg-purple-950/80 w-full overflow-hidden">
                <div
                  key={`${safeIdx}-progress`}
                  className="h-full bg-gradient-to-r from-pink-400 via-purple-400 to-pink-300 slide-progress-bar"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-purple-200 bg-white p-10 text-center">
            <p className="text-slate-500 text-sm">ยังไม่มีภาพสไลด์</p>
          </div>
        )}

        {/* Thumbnail Strip */}
        {slides.length > 1 && (
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5 sm:gap-3">
            {slides.map((slide, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={slide.id}
                  onClick={() => setActiveIdx(idx)}
                  type="button"
                  className={`relative aspect-[16/9] rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                    active
                      ? "border-pink-500 ring-2 ring-pink-300/60 scale-[1.02] shadow-md"
                      : "border-transparent opacity-70 hover:opacity-100 hover:border-purple-300"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image_url}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-heading font-medium text-white truncate text-left">
                    {slide.badge}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && currentSlide && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            type="button"
            aria-label="ปิดภาพเต็มจอ"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {slides.length > 1 && (
            <>
              <button
                onClick={goPrev}
                type="button"
                aria-label="ภาพก่อนหน้า"
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={goNext}
                type="button"
                aria-label="ภาพถัดไป"
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-5xl w-full flex flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentSlide.image_url}
              alt={currentSlide.title}
              className="max-h-[78vh] w-auto rounded-2xl shadow-2xl object-contain border border-white/15"
            />
            <div className="mt-4 text-center max-w-2xl">
              <h4 className="font-heading text-lg font-bold text-white">
                {currentSlide.title}
              </h4>
              {currentSlide.subtitle && (
                <p className="text-sm text-purple-200 mt-1">
                  {currentSlide.subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Admin Add / Edit Slide Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-center min-h-screen px-4 py-8 text-center">
            <div
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <div className="relative inline-block w-full max-w-lg p-6 text-left bg-white shadow-2xl rounded-3xl border border-purple-100">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center">
                    <Images className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-slate-800">
                    {editingSlide ? "แก้ไขภาพสไลด์" : "เพิ่มภาพสไลด์ใหม่"}
                  </h3>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  type="button"
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Slide Image Preview + Upload Button */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-heading font-medium text-slate-700">
                    รูปภาพสไลด์ *
                  </label>

                  {imageUrl.trim() && (
                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-purple-200 bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imageUrl.trim()}
                        alt="ตัวอย่างภาพสไลด์"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={isUploadingFile || isSaving}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-heading font-semibold text-white bg-purple-700 hover:bg-purple-800 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {isUploadingFile ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5 text-pink-200" />
                      )}
                      <span>อัปโหลดรูปจากเครื่อง</span>
                    </button>
                    {imageUrl && (
                      <button
                        type="button"
                        onClick={() => setImageUrl("")}
                        className="px-3 py-2 rounded-xl text-xs font-heading font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/70 cursor-pointer"
                      >
                        ลบรูป
                      </button>
                    )}
                  </div>

                  {uploadError && (
                    <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                      {uploadError}
                    </p>
                  )}

                  <input
                    type="text"
                    value={imageUrl.startsWith("data:") ? "" : imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setUploadError(null);
                    }}
                    placeholder={
                      imageUrl.startsWith("data:")
                        ? "อัปโหลดรูปจากเครื่องแล้ว (หรือวางลิงก์ URL ใหม่เพื่อแทนที่)"
                        : "หรือวางลิงก์รูปภาพ https://... หรือ /images/slides/..."
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                    หัวข้อภาพ *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="เช่น กิจกรรมวันไหว้ครู ประจำปีการศึกษา 2569"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                    คำบรรยายสั้นๆ
                  </label>
                  <textarea
                    rows={2}
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="รายละเอียดเพิ่มเติม..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ป้ายหมวดหมู่ (Badge)
                    </label>
                    <input
                      type="text"
                      value={badge}
                      onChange={(e) => setBadge(e.target.value)}
                      placeholder="กิจกรรมโรงเรียน"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                      ลำดับแสดงผล
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={sortOrder}
                      onChange={(e) => setSortOrder(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2.5 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setModalOpen(false)}
                    type="button"
                    disabled={isSaving}
                    className="px-4 py-2 rounded-xl text-sm font-heading font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || isUploadingFile}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-heading font-medium text-white bg-gradient-to-r from-purple-800 to-pink-600 hover:brightness-110 shadow-md disabled:opacity-60 cursor-pointer"
                  >
                    {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>บันทึกภาพสไลด์</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
