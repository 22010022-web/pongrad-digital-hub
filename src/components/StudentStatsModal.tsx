"use client";

import { useEffect, useState } from "react";
import { GraduationCap, Loader2, X } from "lucide-react";
import {
  getCurrentAcademicYearBE,
  resolveAcademicYear,
} from "@/lib/schoolYear";
import type { StudentStats } from "@/types/hub";

interface StudentStatsModalProps {
  isOpen: boolean;
  currentStats: StudentStats;
  isSaving: boolean;
  onClose: () => void;
  onSave: (stats: StudentStats) => Promise<void>;
}

export function StudentStatsModal({
  isOpen,
  currentStats,
  isSaving,
  onClose,
  onSave,
}: StudentStatsModalProps) {
  const [kindergarten, setKindergarten] = useState(
    currentStats.kindergarten_count
  );
  const [primary, setPrimary] = useState(currentStats.primary_count);
  const [totalOverride, setTotalOverride] = useState<string>(
    String(currentStats.total_students)
  );
  const [autoSum, setAutoSum] = useState(true);
  const [autoYear, setAutoYear] = useState(true);
  const [academicYear, setAcademicYear] = useState(
    resolveAcademicYear(currentStats.academic_year)
  );

  useEffect(() => {
    if (!isOpen) return;
    setKindergarten(currentStats.kindergarten_count);
    setPrimary(currentStats.primary_count);
    setTotalOverride(String(currentStats.total_students));
    setAutoSum(
      currentStats.total_students ===
        currentStats.kindergarten_count + currentStats.primary_count
    );
    const isAuto =
      !currentStats.academic_year ||
      currentStats.academic_year.toLowerCase() === "auto";
    setAutoYear(isAuto);
    setAcademicYear(resolveAcademicYear(currentStats.academic_year));
  }, [isOpen, currentStats]);

  if (!isOpen) return null;

  const computedTotal = autoSum
    ? Math.max(0, Number(kindergarten) || 0) + Math.max(0, Number(primary) || 0)
    : Math.max(0, Number(totalOverride) || 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave({
      total_students: computedTotal,
      kindergarten_count: Math.max(0, Number(kindergarten) || 0),
      primary_count: Math.max(0, Number(primary) || 0),
      academic_year: autoYear
        ? "auto"
        : academicYear.trim() || getCurrentAcademicYearBE(),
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

        <div className="relative inline-block w-full max-w-md p-6 text-left bg-white shadow-2xl rounded-3xl border border-purple-100">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-800">
                  แก้ไขจำนวนนักเรียนปัจจุบัน
                </h3>
                <p className="text-xs text-slate-500">
                  ตัวเลขจะอัปเดตบนส่วนหัวเว็บและสถิติโรงเรียนทันที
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
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-heading font-medium text-slate-700">
                  ปีการศึกษา (พ.ศ.)
                </label>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-purple-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoYear}
                    onChange={(e) => {
                      setAutoYear(e.target.checked);
                      if (e.target.checked) {
                        setAcademicYear(getCurrentAcademicYearBE());
                      }
                    }}
                    className="rounded accent-purple-700"
                  />
                  <span>เปลี่ยนอัตโนมัติทุก พ.ค.</span>
                </label>
              </div>
              <input
                type="text"
                required={!autoYear}
                disabled={autoYear}
                value={autoYear ? `${getCurrentAcademicYearBE()} (อัตโนมัติ)` : academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                placeholder={getCurrentAcademicYearBE()}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm disabled:opacity-70"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                  ระดับปฐมวัย (อ.1–อ.3)
                </label>
                <input
                  type="number"
                  min={0}
                  value={kindergarten}
                  onChange={(e) => {
                    const val = Math.max(0, Number(e.target.value) || 0);
                    setKindergarten(val);
                    if (autoSum) {
                      setTotalOverride(String(val + primary));
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm font-heading font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-heading font-medium text-slate-700 mb-1">
                  ระดับประถมฯ (ป.1–ป.6)
                </label>
                <input
                  type="number"
                  min={0}
                  value={primary}
                  onChange={(e) => {
                    const val = Math.max(0, Number(e.target.value) || 0);
                    setPrimary(val);
                    if (autoSum) {
                      setTotalOverride(String(kindergarten + val));
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-purple-700 focus:outline-none text-sm font-heading font-semibold"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-purple-50/80 border border-purple-100 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-heading font-semibold text-purple-900">
                  จำนวนนักเรียนรวมทั้งหมด
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-purple-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoSum}
                    onChange={(e) => {
                      setAutoSum(e.target.checked);
                      if (e.target.checked) {
                        setTotalOverride(String(kindergarten + primary));
                      }
                    }}
                    className="rounded accent-purple-700"
                  />
                  <span>คำนวณผลรวมอัตโนมัติ</span>
                </label>
              </div>
              {autoSum ? (
                <p className="font-heading text-3xl font-bold text-purple-900">
                  {computedTotal.toLocaleString("th-TH")}{" "}
                  <span className="text-sm font-medium text-purple-600">คน</span>
                </p>
              ) : (
                <input
                  type="number"
                  min={0}
                  value={totalOverride}
                  onChange={(e) => setTotalOverride(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-purple-200 bg-white focus:border-purple-700 focus:outline-none text-lg font-heading font-bold text-purple-900"
                />
              )}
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
                <span>บันทึกจำนวนนักเรียน</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
