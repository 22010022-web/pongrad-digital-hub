"use client";

import { useState } from "react";
import {
  Building2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";

interface LocationMapSectionProps {
  onNotify: (message: string, type?: "success" | "info" | "error") => void;
}

const SCHOOL_ADDRESS =
  "โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) เลขที่ 6 หมู่ 2 ตำบลพลับพลา อำเภอเมืองจันทบุรี จังหวัดจันทบุรี 22000";

const MAP_QUERY = encodeURIComponent(
  "โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) ตำบลพลับพลา อำเภอเมืองจันทบุรี จังหวัดจันทบุรี"
);

const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const GOOGLE_MAPS_DIRECT_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

export function LocationMapSection({ onNotify }: LocationMapSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SCHOOL_ADDRESS);
      setCopied(true);
      onNotify("คัดลอกที่อยู่โรงเรียนวัดโป่งแรดฯ เรียบร้อยแล้วครับ", "success");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify("ไม่สามารถคัดลอกที่อยู่อัตโนมัติได้", "info");
    }
  };

  return (
    <section
      id="location"
      className="bg-white/30 dark:bg-transparent border-t border-purple-200/50 dark:border-white/10 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2">
            <MapPin className="w-3.5 h-3.5 text-pink-600" /> LOCATION &amp;
            GOOGLE MAP
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            ที่ตั้งและแผนที่การเดินทาง
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) ตำบลพลับพลา อำเภอเมืองจันทบุรี
            จังหวัดจันทบุรี
          </p>
        </div>

        {/* 2-Column Liquid Glass Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left: School Address & Contact Card (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-purple-100 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-700 to-pink-600 text-white flex items-center justify-center shadow-md shadow-purple-700/20 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    ที่อยู่สถานศึกษา
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    เลขที่ 6 หมู่ 2 ตำบลพลับพลา อำเภอเมืองจันทบุรี
                    จังหวัดจันทบุรี 22000
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-700 border border-purple-100 flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    สังกัดหน่วยงาน
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-1">
                    สำนักงานเขตพื้นที่การศึกษาประถมศึกษาจันทบุรี เขต 1
                    (สพป.จันทบุรี เขต 1)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-pink-50 text-pink-600 border border-pink-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    โทรศัพท์ติดต่อ
                  </h3>
                  <a
                    href="tel:0879144076"
                    className="inline-block text-sm font-heading font-semibold text-purple-700 hover:text-pink-600 transition-colors mt-1"
                  >
                    087-914-4076
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-slate-900">
                    เวลาทำการราชการ
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    วันจันทร์ – วันศุกร์ เวลา 07:30 – 16:30 น.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-heading font-semibold text-white bg-gradient-to-r from-purple-700 via-purple-600 to-pink-600 hover:brightness-110 shadow-md shadow-purple-700/20 transition-all active:scale-95"
              >
                <Navigation className="w-4 h-4" />
                <span>นำทางด้วย Google Maps</span>
              </a>

              <button
                onClick={handleCopyAddress}
                type="button"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-heading font-medium text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200/80 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>คัดลอกแล้ว</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>คัดลอกที่อยู่</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Google Map Embed (7 cols) */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-purple-200/80 dark:border-white/20 shadow-lg shadow-purple-950/10 bg-purple-50 min-h-[340px] sm:min-h-[400px]">
            <iframe
              title="แผนที่โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) Google Maps"
              src={GOOGLE_MAPS_EMBED_URL}
              className="w-full h-full min-h-[340px] sm:min-h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Floating Open Full Map Pill */}
            <a
              href={GOOGLE_MAPS_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-heading font-semibold text-purple-950 bg-white/90 hover:bg-white backdrop-blur-md border border-purple-200/80 shadow-lg transition-transform hover:scale-105"
            >
              <ExternalLink className="w-3.5 h-3.5 text-pink-600" />
              <span>เปิดดูแผนที่ขนาดใหญ่</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
