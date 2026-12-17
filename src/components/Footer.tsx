"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Code2, Coffee, Eye } from "lucide-react";
import type { SocialLinksConfig } from "@/types/hub";
import {
  FacebookIcon,
  TikTokIcon,
  XIcon,
  YouTubeIcon,
} from "./FloatingSocialDock";

interface FooterProps {
  visitorCount?: number | null;
  socialLinks?: SocialLinksConfig;
}

export function Footer({ visitorCount = null, socialLinks }: FooterProps) {
  const [buddhistYear, setBuddhistYear] = useState<number>(2569);

  useEffect(() => {
    setBuddhistYear(new Date().getFullYear() + 543);
  }, []);

  const hasSocial = Boolean(
    socialLinks &&
      (socialLinks.facebook ||
        socialLinks.youtube ||
        socialLinks.x ||
        socialLinks.tiktok)
  );

  return (
    <footer className="glass-nav border-t border-purple-200/60 dark:border-white/15 text-slate-700 dark:text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        {/* Top Row: Aligned with Navbar style */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-5 border-b border-purple-200/50 dark:border-white/10">
          {/* School Brand */}
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-2xl bg-white/95 p-0.5 shadow-sm border border-purple-100 dark:border-white/20 flex items-center justify-center flex-shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/school-logo.png"
                alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-purple-950 dark:text-white leading-tight">
                โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
              </h3>
              <p className="text-xs text-slate-500 dark:text-white/65 mt-0.5">
                ต.พลับพลา อ.เมืองจันทบุรี จ.จันทบุรี • สพป.จันทบุรี เขต 1
              </p>
            </div>
          </div>

          {/* Right Utilities: Social + Visitor + Back to top */}
          <div className="flex items-center flex-wrap justify-center gap-2">
            {hasSocial && socialLinks && (
              <div className="flex items-center gap-1.5 mr-1">
                {socialLinks.facebook && (
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Facebook"
                    aria-label="Facebook"
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 dark:bg-white/10 hover:bg-[#1877F2] text-[#1877F2] dark:text-white hover:text-white border border-purple-200/70 dark:border-white/15 transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                )}
                {socialLinks.youtube && (
                  <a
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="YouTube"
                    aria-label="YouTube"
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 dark:bg-white/10 hover:bg-[#FF0000] text-[#FF0000] dark:text-white hover:text-white border border-purple-200/70 dark:border-white/15 transition-colors"
                  >
                    <YouTubeIcon className="w-4 h-4" />
                  </a>
                )}
                {socialLinks.x && (
                  <a
                    href={socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="X"
                    aria-label="X"
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 dark:bg-white/10 hover:bg-slate-900 text-slate-800 dark:text-white hover:text-white border border-purple-200/70 dark:border-white/15 transition-colors"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {socialLinks.tiktok && (
                  <a
                    href={socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="TikTok"
                    aria-label="TikTok"
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/75 dark:bg-white/10 hover:bg-pink-600 text-slate-800 dark:text-white hover:text-white border border-purple-200/70 dark:border-white/15 transition-colors"
                  >
                    <TikTokIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-medium bg-white/70 dark:bg-white/10 border border-purple-200/70 dark:border-white/15 text-slate-700 dark:text-white/90">
              <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {visitorCount !== null
                ? `${visitorCount.toLocaleString("th-TH")} ครั้ง`
                : "..."}
            </span>

            <a
              href="#top"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-heading font-semibold text-white bg-gradient-to-r from-purple-700 to-pink-600 hover:brightness-110 shadow-xs transition-all"
            >
              <ArrowUp className="w-3.5 h-3.5" /> ด้านบน
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500 dark:text-white/60">
          <p>
            &copy; {buddhistYear} โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) สงวนลิขสิทธิ์
          </p>
          <p className="inline-flex items-center gap-1.5 font-heading">
            <Code2 className="w-3.5 h-3.5 text-purple-600 dark:text-pink-300 flex-shrink-0" />
            <span>
              พัฒนาโดย ครูเอก · Crafted with code &amp; coffee by Kru Aek
            </span>
            <Coffee className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300 flex-shrink-0" />
          </p>
        </div>
      </div>
    </footer>
  );
}
