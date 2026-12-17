"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Pencil, Share2 } from "lucide-react";
import type { SocialLinksConfig } from "@/types/hub";

interface FloatingSocialDockProps {
  socialLinks: SocialLinksConfig;
  isAdminMode: boolean;
  onEditLinks: () => void;
  onNotifyUnlinked: (platformLabel: string) => void;
}

export function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
    </svg>
  );
}

export function YouTubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

export function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function TikTokIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const SOCIAL_ITEMS: {
  key: keyof SocialLinksConfig;
  label: string;
  hoverBg: string;
  iconColor: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: "facebook",
    label: "Facebook",
    hoverBg: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
    iconColor: "text-[#1877F2] dark:text-[#60a5fa]",
    Icon: FacebookIcon,
  },
  {
    key: "youtube",
    label: "YouTube",
    hoverBg: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
    iconColor: "text-[#FF0000] dark:text-[#f87171]",
    Icon: YouTubeIcon,
  },
  {
    key: "x",
    label: "X (Twitter)",
    hoverBg: "hover:bg-slate-900 hover:text-white hover:border-slate-900 dark:hover:bg-white dark:hover:text-slate-950",
    iconColor: "text-slate-900 dark:text-white",
    Icon: XIcon,
  },
  {
    key: "tiktok",
    label: "TikTok",
    hoverBg: "hover:bg-gradient-to-br hover:from-slate-950 hover:via-pink-600 hover:to-cyan-500 hover:text-white hover:border-pink-400",
    iconColor: "text-slate-900 dark:text-pink-200",
    Icon: TikTokIcon,
  },
];

export function FloatingSocialDock({
  socialLinks,
  isAdminMode,
  onEditLinks,
  onNotifyUnlinked,
}: FloatingSocialDockProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="fixed right-5 sm:right-7 bottom-[86px] sm:bottom-[94px] z-40 flex flex-col items-center gap-2">
      {/* Liquid Glass Vertical Social Capsule */}
      <div className="flex flex-col items-center gap-1.5 p-1.5 rounded-full bg-white/80 dark:bg-[#190f30]/80 backdrop-blur-xl border border-purple-200/80 dark:border-white/20 shadow-[0_10px_30px_rgba(124,58,237,0.22),inset_0_1px_1px_rgba(255,255,255,0.85)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.28)]">
        {/* Collapse / Expand Toggle */}
        <button
          onClick={() => setExpanded((v) => !v)}
          type="button"
          title={expanded ? "ซ่อนปุ่มโซเชียล" : "แสดงช่องทางโซเชียลโรงเรียน"}
          aria-label={expanded ? "ซ่อนปุ่มโซเชียล" : "แสดงช่องทางโซเชียลโรงเรียน"}
          className="w-9 h-9 rounded-full flex items-center justify-center text-purple-700 dark:text-pink-200 hover:bg-purple-100/80 dark:hover:bg-white/15 transition-colors cursor-pointer"
        >
          {expanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <span className="relative flex items-center justify-center">
              <Share2 className="w-4 h-4" />
              <ChevronUp className="w-2.5 h-2.5 absolute -top-2.5 text-pink-500" />
            </span>
          )}
        </button>

        {expanded && (
          <>
            <div className="w-6 h-px bg-purple-200/70 dark:bg-white/15" />

            {SOCIAL_ITEMS.map(({ key, label, hoverBg, iconColor, Icon }) => {
              const url = (socialLinks[key] || "").trim();
              const hasUrl = Boolean(url && url !== "#");

              if (hasUrl) {
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    aria-label={label}
                    className={`group relative w-10 h-10 rounded-full flex items-center justify-center bg-white/75 dark:bg-white/[0.08] border border-purple-100/80 dark:border-white/15 shadow-xs transition-all duration-200 hover:scale-110 active:scale-95 ${iconColor} ${hoverBg}`}
                  >
                    <Icon className="w-4 h-4" />
                    {/* Left Hover Tooltip */}
                    <span className="pointer-events-none absolute right-12 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-heading font-semibold text-white bg-purple-950/90 dark:bg-white/15 backdrop-blur-md border border-white/15 shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                      {label}
                    </span>
                  </a>
                );
              }

              return (
                <button
                  key={key}
                  onClick={() =>
                    isAdminMode ? onEditLinks() : onNotifyUnlinked(label)
                  }
                  type="button"
                  title={
                    isAdminMode
                      ? `คลิกเพื่อเพิ่มลิงก์ ${label}`
                      : `${label} (ยังไม่ได้ผูก URL)`
                  }
                  aria-label={label}
                  className={`group relative w-10 h-10 rounded-full flex items-center justify-center bg-white/60 dark:bg-white/[0.06] border border-purple-100/70 dark:border-white/15 opacity-75 hover:opacity-100 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer ${iconColor} ${hoverBg}`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="pointer-events-none absolute right-12 whitespace-nowrap px-2.5 py-1 rounded-full text-[11px] font-heading font-semibold text-white bg-purple-950/90 dark:bg-white/15 backdrop-blur-md border border-white/15 shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                    {label}
                  </span>
                </button>
              );
            })}

            {isAdminMode && (
              <>
                <div className="w-6 h-px bg-purple-200/70 dark:bg-white/15" />
                <button
                  onClick={onEditLinks}
                  type="button"
                  title="ตั้งค่าลิงก์โซเชียลโรงเรียน"
                  aria-label="ตั้งค่าลิงก์โซเชียลโรงเรียน"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-white shadow-sm transition-transform hover:scale-105 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
