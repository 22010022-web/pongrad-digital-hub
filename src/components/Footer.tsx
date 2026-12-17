"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Code2, Coffee, Eye, Sparkles } from "lucide-react";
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

const FOOTER_LINKS = [
  { href: "#identity", label: "อัตลักษณ์และแนวทางการจัดการศึกษา" },
  { href: "#digital-hub", label: "ศูนย์รวมระบบดิจิทัล" },
  { href: "#history", label: "ประวัติโรงเรียนและไทม์ไลน์" },
  { href: "#directors", label: "ทำเนียบผู้บริหาร (17 ท่าน)" },
  { href: "#staff", label: "ทำเนียบครูและบุคลากรปัจจุบัน" },
  { href: "#board", label: "คณะกรรมการสถานศึกษา (9 ท่าน)" },
  { href: "#location", label: "ที่ตั้งและแผนที่ Google Maps" },
];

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
    <footer className="relative overflow-hidden bg-gradient-to-br from-purple-950 via-purple-900 to-purple-950 text-white">
      {/* Top Animated Shimmer Accent Line */}
      <div className="relative h-[3px] w-full overflow-hidden bg-white/15">
        <div className="h-full w-full bg-gradient-to-r from-purple-500 via-pink-400 to-purple-500 opacity-85" />
        <div className="animate-shimmer-line pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent opacity-95" />
      </div>

      {/* Ambient Liquid Glass Refraction Orbs & Pattern */}
      <div className="pointer-events-none absolute inset-0 hero-pattern opacity-45" />
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-purple-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-10 w-80 h-80 rounded-full bg-pink-500/25 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Main Liquid Glass Container */}
        <div className="relative rounded-[32px] p-6 sm:p-8 glass-noise bg-white/[0.06] backdrop-blur-2xl border border-white/15 shadow-[0_16px_48px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.3)] overflow-hidden">
          {/* Top Rim Specular Shine */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/75 to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-white/12">
            {/* Col 1: School Info (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="w-13 h-13 rounded-2xl bg-white/95 p-1 border border-pink-300/60 shadow-lg flex items-center justify-center flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/school-logo.png"
                    alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-heading font-semibold bg-white/12 border border-white/20 text-pink-200 mb-1">
                    <Sparkles className="w-2.5 h-2.5" /> PONGRAD DIGITAL HUB
                  </span>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-white leading-tight">
                    โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
                  </h3>
                  <p className="text-xs text-pink-200/90 font-heading mt-0.5">
                    สถาปนา 17 มกราคม พ.ศ. 2467 • กว่า 102 ปีแห่งการสร้างคนดี
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-sm text-purple-100/90 pt-1">
                <p>เลขที่ 6 หมู่ 2 ตำบลพลับพลา อำเภอเมืองจันทบุรี จังหวัดจันทบุรี 22000</p>
                <p className="text-xs text-purple-200/80">
                  สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษาจันทบุรี เขต 1 (สพป.จันทบุรี เขต 1)
                </p>
                <p className="text-xs text-pink-200 font-heading pt-1">
                  คำขวัญ: “สามัคคี ทวีปัญญา รักษาสัตย์” • ปรัชญา: “สามคฺคี ปรมํ พลํ”
                </p>
              </div>

              {/* Liquid Glass Social Pills */}
              {hasSocial && socialLinks && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {socialLinks.facebook && (
                    <a
                      href={socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-semibold bg-white/10 hover:bg-[#1877F2] text-white border border-white/20 backdrop-blur-md shadow-xs transition-all hover:scale-105"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" /> Facebook
                    </a>
                  )}
                  {socialLinks.youtube && (
                    <a
                      href={socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-semibold bg-white/10 hover:bg-[#FF0000] text-white border border-white/20 backdrop-blur-md shadow-xs transition-all hover:scale-105"
                    >
                      <YouTubeIcon className="w-3.5 h-3.5" /> YouTube
                    </a>
                  )}
                  {socialLinks.x && (
                    <a
                      href={socialLinks.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-semibold bg-white/10 hover:bg-slate-900 text-white border border-white/20 backdrop-blur-md shadow-xs transition-all hover:scale-105"
                    >
                      <XIcon className="w-3.5 h-3.5" /> X
                    </a>
                  )}
                  {socialLinks.tiktok && (
                    <a
                      href={socialLinks.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-semibold bg-white/10 hover:bg-pink-600 text-white border border-white/20 backdrop-blur-md shadow-xs transition-all hover:scale-105"
                    >
                      <TikTokIcon className="w-3.5 h-3.5" /> TikTok
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Col 2: Quick Links Glass Grid (5 cols) */}
            <div className="lg:col-span-5">
              <h4 className="font-heading font-semibold text-sm text-pink-200 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-4 rounded-full bg-gradient-to-b from-pink-300 to-purple-400" />
                เมนูลัดภายในเว็บไซต์
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-2 rounded-2xl text-xs font-heading font-medium text-purple-100/90 hover:text-white bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 hover:border-white/25 backdrop-blur-md transition-all truncate"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-purple-200/85">
            <div className="text-center md:text-left space-y-1">
              <p>
                &copy; {buddhistYear} โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
                สงวนลิขสิทธิ์
              </p>
              <p className="inline-flex items-center justify-center md:justify-start gap-1.5 text-[11px] text-pink-200/90 font-heading flex-wrap">
                <Code2 className="w-3.5 h-3.5 text-pink-300 flex-shrink-0" />
                <span>
                  พัฒนาโดย ครูเอก · &copy; 2026 Crafted with code &amp; coffee by
                  Kru Aek. All rights reserved.
                </span>
                <Coffee className="w-3.5 h-3.5 text-pink-300 flex-shrink-0" />
              </p>
            </div>

            <div className="flex items-center flex-wrap justify-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-pink-100 font-heading font-medium backdrop-blur-md">
                <Eye className="w-3.5 h-3.5 text-emerald-300" />
                ผู้เข้าชม{" "}
                {visitorCount !== null
                  ? visitorCount.toLocaleString("th-TH")
                  : "..."}{" "}
                ครั้ง
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 font-heading font-medium text-pink-100 backdrop-blur-md">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400 border border-white/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-pink-400 border border-white/50 -ml-1" />
                สีประจำโรงเรียน: ม่วง – ชมพู
              </span>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-600/80 to-pink-600/80 hover:brightness-110 text-white border border-white/25 font-heading font-semibold shadow-sm backdrop-blur-md transition-all active:scale-95"
              >
                <ArrowUp className="w-3.5 h-3.5" /> กลับขึ้นด้านบน
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
