"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
          : 0;
      const shouldShow = scrollTop > 260;

      setProgress((prev) => (prev === pct ? prev : pct));
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // SVG progress ring geometry
  const size = 54;
  const strokeWidth = 3;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      type="button"
      aria-label="กลับขึ้นด้านบนสุด"
      title="กลับขึ้นด้านบนสุด"
      className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${
        visible
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-y-5 scale-90 pointer-events-none"
      }`}
    >
      {/* Outer Liquid Glass Pill with Scroll Progress Ring */}
      <div className="relative flex items-center justify-center w-[54px] h-[54px] rounded-full bg-white/80 dark:bg-[#190f30]/80 backdrop-blur-xl border border-purple-200/80 dark:border-white/20 shadow-[0_10px_28px_rgba(124,58,237,0.28),inset_0_1px_1px_rgba(255,255,255,0.85)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105 group-active:scale-95">
        {/* Progress Ring SVG */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 -rotate-90 pointer-events-none"
        >
          <defs>
            <linearGradient id="pongradScrollGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--theme-ring-start, #9333ea)" />
              <stop offset="100%" stopColor="var(--theme-ring-end, #ec4899)" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-purple-200/50 dark:text-white/10"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#pongradScrollGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>

        {/* Center Gradient Button */}
        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-700 via-purple-600 to-pink-600 text-white shadow-md shadow-pink-500/25">
          <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}
