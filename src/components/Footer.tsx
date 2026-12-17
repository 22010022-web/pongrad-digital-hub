"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Code2, Coffee, Eye } from "lucide-react";
import { getCurrentBuddhistYear } from "@/lib/schoolYear";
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
  { href: "#board", label: "คณะกรรมการสถานศึกษาขั้นพื้นฐาน" },
  { href: "#location", label: "ที่ตั้งและแผนที่ Google Maps" },
];

export function Footer({ visitorCount = null, socialLinks }: FooterProps) {
  const [buddhistYear, setBuddhistYear] = useState<number>(() =>
    getCurrentBuddhistYear()
  );

  useEffect(() => {
    setBuddhistYear(getCurrentBuddhistYear());
  }, []);

  const hasSocial = Boolean(
    socialLinks &&
      (socialLinks.facebook ||
        socialLinks.youtube ||
        socialLinks.x ||
        socialLinks.tiktok)
  );

  return (
    <footer className="bg-gradient-to-br from-purple-950 via-purple-900 to-pink-900 text-white border-t-2 border-pink-400/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-7 border-b border-white/15">
          {/* Col 1: School Info (7 cols) */}
          <div className="md:col-span-7 space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white/95 p-1 border border-pink-300/60 shadow-sm flex items-center justify-center flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/school-logo.png"
                  alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-white leading-tight">
                  โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
                </h3>
                <p className="text-xs text-pink-200 font-heading mt-0.5">
                  PONGRAD DIGITAL HUB • สถาปนา 17 มกราคม พ.ศ. 2467
                </p>
              </div>
            </div>

            <p className="text-sm text-purple-100/90 pt-1">
              เลขที่ 6 หมู่ 2 ตำบลพลับพลา อำเภอเมืองจันทบุรี จังหวัดจันทบุรี
              22000
            </p>
            <p className="text-xs text-purple-200/80">
              สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษาจันทบุรี เขต 1
              (สพป.จันทบุรี เขต 1)
            </p>
            <p className="text-xs text-pink-200 font-heading">
              คำขวัญ: “สามัคคี ทวีปัญญา รักษาสัตย์” • ปรัชญา: “สามคฺคี ปรมํ พลํ”
            </p>

            {hasSocial && socialLinks && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {socialLinks.facebook && (
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-[#1877F2] text-white border border-white/15 transition-colors"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" /> Facebook
                  </a>
                )}
                {socialLinks.youtube && (
                  <a
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-[#FF0000] text-white border border-white/15 transition-colors"
                  >
                    <YouTubeIcon className="w-3.5 h-3.5" /> YouTube
                  </a>
                )}
                {socialLinks.x && (
                  <a
                    href={socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-slate-900 text-white border border-white/15 transition-colors"
                  >
                    <XIcon className="w-3.5 h-3.5" /> X
                  </a>
                )}
                {socialLinks.tiktok && (
                  <a
                    href={socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-pink-600 text-white border border-white/15 transition-colors"
                  >
                    <TikTokIcon className="w-3.5 h-3.5" /> TikTok
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Col 2: Quick Links (5 cols) */}
          <div className="md:col-span-5">
            <h4 className="font-heading font-semibold text-sm text-pink-200 mb-3">
              เมนูลัด
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-purple-100/90">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-pink-200 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-200/85">
          <div className="text-center sm:text-left space-y-1">
            <p>
              &copy; {buddhistYear} โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
              สงวนลิขสิทธิ์
            </p>
            <p className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-pink-200/90 font-heading flex-wrap">
              <Code2 className="w-3.5 h-3.5 text-pink-300 flex-shrink-0" />
              <span>
                พัฒนาโดย ครูเอก · &copy; 2026 Crafted with code &amp; coffee by
                Kru Aek. All rights reserved.
              </span>
              <Coffee className="w-3.5 h-3.5 text-pink-300 flex-shrink-0" />
            </p>
          </div>

          <div className="flex items-center flex-wrap justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-pink-100 font-heading font-medium">
              <Eye className="w-3.5 h-3.5 text-emerald-300" />
              ผู้เข้าชม{" "}
              {visitorCount !== null
                ? visitorCount.toLocaleString("th-TH")
                : "..."}{" "}
              ครั้ง
            </span>
            <span className="inline-flex items-center gap-1.5 font-heading font-medium text-pink-200">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 border border-white/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400 border border-white/50 -ml-1" />
              สีประจำโรงเรียน: ม่วง – ชมพู
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 hover:bg-pink-500 text-white font-heading font-medium transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" /> กลับขึ้นด้านบน
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
