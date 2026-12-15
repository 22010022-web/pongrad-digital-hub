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
}

export interface HubSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image_url: string;
  sort_order: number;
  is_active?: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}
