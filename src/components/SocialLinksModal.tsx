"use client";

import { useEffect, useState } from "react";
import { Loader2, Share2, X } from "lucide-react";
import type { SocialLinksConfig } from "@/types/hub";
import {
  FacebookIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from "./FloatingSocialDock";

interface SocialLinksModalProps {
  isOpen: boolean;
  currentLinks: SocialLinksConfig;
  isSaving: boolean;
  onClose: () => void;
  onSave: (links: SocialLinksConfig) => Promise<void>;
}

export function SocialLinksModal({
  isOpen,
  currentLinks,
  isSaving,
  onClose,
  onSave,
}: SocialLinksModalProps) {
  const [facebook, setFacebook] = useState(currentLinks.facebook);
  const [youtube, setYoutube] = useState(currentLinks.youtube);
  const [x, setX] = useState(currentLinks.x);
  const [tiktok, setTiktok] = useState(currentLinks.tiktok);

  useEffect(() => {
    if (!isOpen) return;
    setFacebook(currentLinks.facebook || "");
    setYoutube(currentLinks.youtube || "");
    setX(currentLinks.x || "");
    setTiktok(currentLinks.tiktok || "");
  }, [isOpen, currentLinks]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({
      facebook: facebook.trim(),
      youtube: youtube.trim(),
      x: x.trim(),
      tiktok: tiktok.trim(),
    });
  };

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

        <div className="relative inline-block w-full max-w-lg p-6 text-left bg-white shadow-2xl rounded-3xl border border-purple-100">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center">
                <Share2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-800">
                  ตั้งค่าช่องทางโซเชียลโรงเรียน
                </h3>
                <p className="text-xs text-slate-500">
                  เชื่อมลิงก์ Facebook, YouTube, X และ TikTok ที่แถบด้านขวาและท้ายเว็บ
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
            <div>
              <label className="flex items-center gap-1.5 text-xs font-heading font-semibold text-slate-700 mb-1">
                <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2]" />
                Facebook Page URL
              </label>
              <input
                type="url"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                placeholder="https://www.facebook.com/..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-heading font-semibold text-slate-700 mb-1">
                <YouTubeIcon className="w-3.5 h-3.5 text-[#FF0000]" />
                YouTube Channel URL
              </label>
              <input
                type="url"
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
                placeholder="https://www.youtube.com/@..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-heading font-semibold text-slate-700 mb-1">
                <XIcon className="w-3.5 h-3.5 text-slate-900" />
                X (Twitter) URL
              </label>
              <input
                type="url"
                value={x}
                onChange={(e) => setX(e.target.value)}
                placeholder="https://x.com/..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-heading font-semibold text-slate-700 mb-1">
                <TikTokIcon className="w-3.5 h-3.5 text-slate-900" />
                TikTok URL
              </label>
              <input
                type="url"
                value={tiktok}
                onChange={(e) => setTiktok(e.target.value)}
                placeholder="https://www.tiktok.com/@..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm"
              />
            </div>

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
                disabled={isSaving}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-heading font-medium text-white bg-gradient-to-r from-purple-800 to-pink-600 hover:brightness-110 shadow-md disabled:opacity-60 cursor-pointer"
              >
                {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>บันทึกลิงก์โซเชียล</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
