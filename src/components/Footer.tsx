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

  return (
    <footer className="bg-gradient-to-br from-purple-950 via-purple-900 to-purple-950 text-white border-t-4 border-pink-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Col 1: School Info */}
          <div className="md:col-span-2 space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/95 p-1 border border-pink-300/60 shadow-md flex items-center justify-center flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/school-logo.png"
                  alt="ตราโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-white">
                  โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
                </h3>
                <p className="text-xs text-pink-300 font-heading">
                  PONGRAD DIGITAL HUB • สถาปนา 17 มกราคม พ.ศ. 2467
                </p>
              </div>
            </div>
            <p className="text-sm text-purple-100/90 pt-2">
              ตำบลพลับพลา อำเภอเมืองจันทบุรี จังหวัดจันทบุรี 22000
            </p>
            <p className="text-xs text-purple-200/80">
              สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษาจันทบุรี เขต 1
              (สพป.จันทบุรี เขต 1)
            </p>
            <p className="text-xs text-pink-200 font-heading pt-1">
              คำขวัญ: “สามัคคี ทวีปัญญา รักษาสัตย์” • ปรัชญา: “สามคฺคี ปรมํ พลํ”
            </p>
            {socialLinks &&
              (socialLinks.facebook ||
                socialLinks.youtube ||
                socialLinks.x ||
                socialLinks.tiktok) && (
                <div className="flex flex-wrap items-center gap-2 pt-3">
                  {socialLinks.facebook && (
                    <a
                      href={socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-[#1877F2] text-white border border-white/15 transition-colors"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" /> Facebook
                    </a>
                  )}
                  {socialLinks.youtube && (
                    <a
                      href={socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-[#FF0000] text-white border border-white/15 transition-colors"
                    >
                      <YouTubeIcon className="w-3.5 h-3.5" /> YouTube
                    </a>
                  )}
                  {socialLinks.x && (
                    <a
                      href={socialLinks.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-slate-900 text-white border border-white/15 transition-colors"
                    >
                      <XIcon className="w-3.5 h-3.5" /> X
                    </a>
                  )}
                  {socialLinks.tiktok && (
                    <a
                      href={socialLinks.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-medium bg-white/10 hover:bg-pink-600 text-white border border-white/15 transition-colors"
                    >
                      <TikTokIcon className="w-3.5 h-3.5" /> TikTok
                    </a>
                  )}
                </div>
              )}
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-pink-300 mb-3">
              เมนูลัด
            </h4>
            <ul className="space-y-2 text-sm text-purple-100/90">
              <li>
                <a
                  href="#identity"
                  className="hover:text-pink-300 transition-colors"
                >
                  อัตลักษณ์และแนวทางการจัดการศึกษา
                </a>
              </li>
              <li>
                <a
                  href="#digital-hub"
                  className="hover:text-pink-300 transition-colors"
                >
                  ศูนย์รวมระบบดิจิทัล
                </a>
              </li>
              <li>
                <a
                  href="#history"
                  className="hover:text-pink-300 transition-colors"
                >
                  ประวัติโรงเรียนและไทม์ไลน์
                </a>
              </li>
              <li>
                <a
                  href="#directors"
                  className="hover:text-pink-300 transition-colors"
                >
                  ทำเนียบผู้บริหาร (17 ท่าน)
                </a>
              </li>
              <li>
                <a
                  href="#board"
                  className="hover:text-pink-300 transition-colors"
                >
                  คณะกรรมการสถานศึกษา (9 ท่าน)
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="hover:text-pink-300 transition-colors"
                >
                  ที่ตั้งและแผนที่ Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-purple-200/80">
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
          <div className="flex items-center flex-wrap justify-center gap-3 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 border border-pink-400/30 text-pink-100 font-heading font-medium">
              <Eye className="w-3.5 h-3.5 text-emerald-300" />
              ผู้เข้าชม{" "}
              {visitorCount !== null
                ? visitorCount.toLocaleString("th-TH")
                : "..."}{" "}
              ครั้ง
            </span>
            <span className="flex items-center gap-1.5 font-heading font-medium text-pink-200">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 border border-white/40" />
              <span className="w-2.5 h-2.5 rounded-full bg-pink-400 border border-white/40 -ml-1" />
              สีประจำโรงเรียน: ม่วง – ชมพู
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-pink-500 hover:text-white text-pink-200 font-heading font-medium transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" /> กลับขึ้นด้านบน
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
