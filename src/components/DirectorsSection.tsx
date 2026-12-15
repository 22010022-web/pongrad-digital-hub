"use client";

import { useMemo, useState } from "react";
import { Award, Search, UserCheck } from "lucide-react";
import { DIRECTORS_DATA } from "@/data/schoolData";

export function DirectorsSection() {
  const [query, setQuery] = useState("");

  const filteredDirectors = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DIRECTORS_DATA;
    return DIRECTORS_DATA.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.period.toLowerCase().includes(q) ||
        d.position.toLowerCase().includes(q) ||
        String(d.no) === q
    );
  }, [query]);

  return (
    <section
      id="directors"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-purple-50 text-purple-700 border border-purple-200 mb-2">
            <Award className="w-3.5 h-3.5 text-pink-600" /> SCHOOL LEADERSHIP
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            ทำเนียบผู้บริหารโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-1">
            ผู้บริหารสถานศึกษาตั้งแต่ปี พ.ศ. 2467 จนถึงปัจจุบัน รวมทั้งสิ้น 17
            ท่าน
          </p>
        </div>

        {/* Director Search */}
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาชื่อผู้บริหาร หรือปี พ.ศ...."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-purple-600 focus:outline-none text-sm shadow-sm"
          />
        </div>
      </div>

      {/* Current Director Highlight Card (#17) */}
      <div className="mb-8 rounded-3xl bg-gradient-to-r from-purple-900 via-purple-800 to-pink-600 p-1 shadow-lg shadow-purple-900/15">
        <div className="bg-white/95 backdrop-blur rounded-[22px] p-5 sm:p-7 flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-purple-800 to-pink-600 text-pink-100 flex flex-col items-center justify-center shadow-md border-2 border-pink-300 flex-shrink-0">
            <UserCheck className="w-9 h-9" />
            <span className="text-[10px] font-heading font-bold text-pink-100 mt-1">
              ลำดับที่ 17
            </span>
          </div>
          <div className="text-center sm:text-left flex-grow">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-pink-100 text-pink-800 border border-pink-300 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              ผู้อำนวยการโรงเรียนคนปัจจุบัน
            </span>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-purple-950">
              นางสาวอำพร คงเจริญ
            </h3>
            <p className="text-sm sm:text-base text-slate-600 font-medium mt-0.5">
              ตำแหน่ง: ผู้อำนวยการโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)
            </p>
            <p className="text-xs sm:text-sm text-purple-700 font-heading font-medium mt-1">
              วาระการดำรงตำแหน่ง: 18 มกราคม พ.ศ. 2567 – ปัจจุบัน
            </p>
          </div>
        </div>
      </div>

      {/* Directors Table (Responsive) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-purple-50/80 border-b border-purple-100 text-purple-900 font-heading text-xs sm:text-sm">
                <th className="py-3.5 px-4 sm:px-6 font-semibold w-20 text-center">
                  ลำดับ
                </th>
                <th className="py-3.5 px-4 sm:px-6 font-semibold">
                  ชื่อ – สกุล
                </th>
                <th className="py-3.5 px-4 sm:px-6 font-semibold">
                  ระยะเวลาดำรงตำแหน่ง
                </th>
                <th className="py-3.5 px-4 sm:px-6 font-semibold">ตำแหน่ง</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredDirectors.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400">
                    ไม่พบรายชื่อผู้บริหารที่ค้นหา
                  </td>
                </tr>
              ) : (
                filteredDirectors.map((d) => (
                  <tr
                    key={d.no}
                    className={`transition-colors ${
                      d.current
                        ? "bg-pink-50/70 font-medium"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <td
                      className={`py-3.5 px-4 sm:px-6 text-center font-heading font-semibold ${
                        d.current ? "text-purple-800" : "text-slate-500"
                      }`}
                    >
                      {d.no}
                    </td>
                    <td
                      className={`py-3.5 px-4 sm:px-6 font-heading ${
                        d.current
                          ? "text-purple-950 font-bold"
                          : "text-slate-800"
                      }`}
                    >
                      {d.name}
                      {d.current && (
                        <span className="ml-2 inline-block px-2 py-0.5 rounded-full text-[10px] bg-purple-700 text-pink-200">
                          ปัจจุบัน
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-slate-600">
                      {d.period}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-lg text-xs font-heading ${
                          d.position === "ผู้อำนวยการ"
                            ? "bg-purple-50 text-purple-800 border border-purple-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {d.position}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
