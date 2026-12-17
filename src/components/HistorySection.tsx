"use client";

import { useState } from "react";
import { ChevronDown, History, Milestone, ScrollText } from "lucide-react";
import { TIMELINE_DATA } from "@/data/schoolData";
import { getSchoolAgeYears } from "@/lib/schoolYear";

export function HistorySection() {
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(() => {
    const initial = new Set<number>([0]);
    TIMELINE_DATA.forEach((item, idx) => {
      if (item.highlight) initial.add(idx);
    });
    return initial;
  });

  const allExpanded = expandedIndices.size === TIMELINE_DATA.length;

  const toggleItem = (idx: number) => {
    setExpandedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIndices(new Set());
    } else {
      setExpandedIndices(new Set(TIMELINE_DATA.map((_, idx) => idx)));
    }
  };

  return (
    <section
      id="history"
      className="bg-white border-y border-slate-200/80 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-pink-50 text-pink-700 border border-pink-200 mb-2">
            <History className="w-3.5 h-3.5" /> SCHOOL HERITAGE •{" "}
            {getSchoolAgeYears()} ปี
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            ประวัติโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            เส้นทางแห่งความร่วมมือระหว่างวัด ชุมชน และสถานศึกษา
            จากศาลาการเปรียญสู่โรงเรียนยุคดิจิทัล
          </p>
        </div>

        {/* Origin Summary Box */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 text-white p-6 sm:p-8 mb-10 shadow-xl shadow-purple-900/15 border border-pink-400/30">
          <div className="absolute right-0 top-0 w-64 h-64 bg-pink-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-pink-500/20 border border-pink-300/40 flex items-center justify-center text-pink-200">
              <ScrollText className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-heading font-semibold text-pink-200 uppercase tracking-wider">
                จุดกำเนิดสถานศึกษา • 17 มกราคม พ.ศ. 2467
              </div>
              <p className="text-sm sm:text-base text-purple-50 leading-relaxed">
                โรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร) เปิดทำการสอนครั้งแรกเมื่อวันที่{" "}
                <strong>17 มกราคม พ.ศ. 2467</strong> โดย{" "}
                <strong>หลวงระงับ ประจันตคาม</strong> (นายอำเภอเมืองจันทบุรี),{" "}
                <strong>ขุนไวย</strong> (กำนันตำบลพลับพลา) และ{" "}
                <strong>พระอธิการ ถุ่ย ฐิติปญฺโญ</strong>{" "}
                (เจ้าอาวาสวัดโป่งแรด) ใช้ศาลาการเปรียญของวัดเป็นที่เล่าเรียน มี{" "}
                <strong>พระภิกษุฝุ่น ผลพฤกษา</strong> เป็นครูใหญ่ และ{" "}
                <strong>นายชิน เวชสรรเสริญ</strong> เป็นครูน้อย
                มีนักเรียนรุ่นแรกจำนวน <strong>38 คน</strong> (ชาย 29 คน หญิง 9
                คน)
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Timeline / Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4 gap-3">
            <h3 className="font-heading font-semibold text-slate-800 text-base sm:text-lg flex items-center gap-2">
              <Milestone className="w-5 h-5 text-purple-700 flex-shrink-0" />
              <span>ไทม์ไลน์พัฒนาการสำคัญ (คลิกเพื่ออ่านรายละเอียด)</span>
            </h3>
            <button
              onClick={toggleAll}
              type="button"
              className="flex-shrink-0 text-xs font-heading font-medium text-purple-700 hover:text-purple-900 bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-200 transition-colors cursor-pointer"
            >
              {allExpanded ? "ย่อทั้งหมด" : "ขยายทั้งหมด"}
            </button>
          </div>

          <div className="relative border-l-2 border-purple-200 ml-3 sm:ml-4 space-y-4">
            {TIMELINE_DATA.map((item, idx) => {
              const isOpen = expandedIndices.has(idx);
              return (
                <div key={item.year} className="relative pl-6 sm:pl-8">
                  <span
                    className={`absolute -left-[9px] top-4 w-4 h-4 rounded-full shadow ${
                      item.highlight
                        ? "bg-purple-600 ring-4 ring-pink-300"
                        : "bg-pink-500 border-4 border-white"
                    }`}
                  />
                  <div
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      item.highlight
                        ? "bg-gradient-to-r from-purple-50 to-pink-50/70 border-pink-400"
                        : "bg-slate-50 hover:bg-purple-50/40 border-slate-200/80"
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(idx)}
                      type="button"
                      aria-expanded={isOpen}
                      className="w-full text-left px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-heading font-bold w-fit ${
                            item.highlight
                              ? "bg-purple-700 text-pink-200"
                              : "bg-purple-100 text-purple-800"
                          }`}
                        >
                          {item.year}
                        </span>
                        <h4 className="font-heading font-semibold text-slate-800 text-sm sm:text-base">
                          {item.title}
                        </h4>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-4 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                        {item.detail}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
