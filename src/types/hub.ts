export type ProjectStatus = "active" | "ready" | "developing";

export type ProjectColor =
  | "purple"
  | "pink"
  | "blue"
  | "emerald"
  | "indigo"
  | "rose";

export type ProjectIconName =
  | "file-check-2"
  | "clipboard-list"
  | "calendar-check"
  | "heart-handshake"
  | "newspaper"
  | "globe"
  | "images"
  | "gamepad-2"
  | "file-text"
  | "rocket";

export type ProjectCategory =
  | "บริหารวิชาการ"
  | "บริหารงานบุคคล/ทั่วไป"
  | "การศึกษาพิเศษ"
  | "ประชาสัมพันธ์"
  | "สื่อการสอน/เครื่องมือ";

export interface HubProject {
  id: string;
  code: string;
  title: string;
  description: string;
  category: string;
  status: ProjectStatus;
  url: string;
  icon: string;
  color: ProjectColor;
  sort_order: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

export interface DirectorItem {
  no: number;
  name: string;
  period: string;
  position: string;
  current?: boolean;
}

export type BoardRole =
  | "ประธานกรรมการ"
  | "กรรมการและเลขานุการ"
  | "กรรมการ";

export type BoardIconName =
  | "crown"
  | "graduation-cap"
  | "building-2"
  | "landmark"
  | "award"
  | "heart-handshake"
  | "home"
  | "sun"
  | "file-signature";

export interface BoardMember {
  no: number;
  name: string;
  type: string;
  role: string;
  icon:
    | "graduation-cap"
    | "building-2"
    | "landmark"
    | "award"
    | "heart-handshake"
    | "home"
    | "sun"
    | "file-signature";
  isSecretary?: boolean;
  photo_url?: string;
}

export interface HubBoardMember {
  id: string;
  legacy_no?: number;
  name: string;
  type: string;
  role: BoardRole;
  icon: BoardIconName;
  photo_url?: string;
  sort_order: number;
}

export type BoardPhotosMap = Record<string, string>;

export interface HubSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image_url: string;
  sort_order: number;
  is_active?: boolean;
}

export type HeroBgPosition = "center" | "top" | "bottom";

export interface HeroBackgroundConfig {
  image_url: string;
  opacity: number; // 0 to 0.65
  position: HeroBgPosition;
}

export type StaffGroup =
  | "ผู้บริหาร"
  | "ปฐมวัย"
  | "ประถมศึกษา"
  | "บุคลากรสนับสนุน";

export interface HubStaff {
  id: string;
  full_name: string;
  short_name: string;
  position: string;
  department: string;
  subjects: string;
  staff_group: StaffGroup;
  photo_url?: string;
  sort_order: number;
  is_active?: boolean;
}

export interface StudentStats {
  total_students: number;
  kindergarten_count: number;
  primary_count: number;
  academic_year: string;
}

export interface SocialLinksConfig {
  facebook: string;
  youtube: string;
  x: string;
  tiktok: string;
}

export type SchoolThemeId =
  | "purple-pink"
  | "slate-white"
  | "navy-white"
  | "sky-white"
  | "pink-white"
  | "emerald-white"
  | "maroon-gold";

export interface SchoolThemeOption {
  id: SchoolThemeId;
  name: string;
  subtitle: string;
  swatchPrimary: string;
  swatchSecondary: string;
}

export interface ToastItem {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}
