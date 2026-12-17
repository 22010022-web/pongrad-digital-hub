import { getSchoolAgeYears } from "@/lib/schoolYear";
import type {
  BoardMember,
  DirectorItem,
  HeroBackgroundConfig,
  HubBoardMember,
  HubProject,
  HubSlide,
  HubStaff,
  ProjectColor,
  SchoolThemeId,
  SchoolThemeOption,
  SocialLinksConfig,
  StudentStats,
  TimelineItem,
} from "@/types/hub";

export const DEFAULT_SCHOOL_THEME: SchoolThemeId = "purple-pink";

export const SCHOOL_THEMES: SchoolThemeOption[] = [
  {
    id: "purple-pink",
    name: "ม่วง – ชมพู",
    subtitle: "สีประจำโรงเรียนวัดโป่งแรดฯ",
    swatchPrimary: "#6b21a8",
    swatchSecondary: "#ec4899",
  },
  {
    id: "slate-white",
    name: "เทา – ขาว",
    subtitle: "มินิมอล สะอาดตา หรูหรา",
    swatchPrimary: "#334155",
    swatchSecondary: "#e2e8f0",
  },
  {
    id: "navy-white",
    name: "น้ำเงิน – ขาว",
    subtitle: "สุขุม เป็นทางการ สง่างาม",
    swatchPrimary: "#1e3a8a",
    swatchSecondary: "#93c5fd",
  },
  {
    id: "sky-white",
    name: "ฟ้า – ขาว",
    subtitle: "สดใส โปร่งสบาย ทันสมัย",
    swatchPrimary: "#0284c7",
    swatchSecondary: "#bae6fd",
  },
  {
    id: "pink-white",
    name: "ชมพู – ขาว",
    subtitle: "อ่อนโยน อบอุ่น ละมุนตา",
    swatchPrimary: "#db2777",
    swatchSecondary: "#fbcfe8",
  },
  {
    id: "emerald-white",
    name: "เขียว – ขาว",
    subtitle: "ร่มรื่น ธรรมชาติ สดชื่น",
    swatchPrimary: "#047857",
    swatchSecondary: "#a7f3d0",
  },
  {
    id: "maroon-gold",
    name: "เลือดหมู – ทอง",
    subtitle: "ทรงคุณค่า คลาสสิก ภูมิฐาน",
    swatchPrimary: "#881337",
    swatchSecondary: "#f59e0b",
  },
];

export const DEFAULT_SOCIAL_LINKS: SocialLinksConfig = {
  facebook: "",
  youtube: "",
  x: "",
  tiktok: "",
};

export const DEFAULT_HERO_BACKGROUND: HeroBackgroundConfig = {
  image_url: "/images/slides/slide-campus.jpg",
  opacity: 0.22,
  position: "center",
};

export const DEFAULT_STUDENT_STATS: StudentStats = {
  total_students: 120,
  kindergarten_count: 32,
  primary_count: 88,
  academic_year: "auto",
};

export const DEFAULT_STAFF: HubStaff[] = [
  {
    id: "staff-1",
    full_name: "นางสาวอำพร คงเจริญ",
    short_name: "ผอ.อำพร",
    position: "ผู้อำนวยการสถานศึกษา",
    department: "บริหารสถานศึกษา",
    subjects: "บริหารจัดการสถานศึกษา",
    staff_group: "ผู้บริหาร",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "staff-2",
    full_name: "นางสาวธารารัตน์ สามิภักดิ์",
    short_name: "ครูธารารัตน์",
    position: "ครู ชำนาญการ (ค.ศ.2)",
    department: "ระดับปฐมวัย (อ.1 – อ.2) / งานกลุ่มบริหารบุคคล",
    subjects: "การจัดประสบการณ์การเรียนรู้ระดับปฐมวัย",
    staff_group: "ปฐมวัย",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "staff-3",
    full_name: "นางสาวนภาวรรณ สันดิษฐ์",
    short_name: "ครูนภาวรรณ",
    position: "ครู",
    department: "ระดับปฐมวัย (อ.3)",
    subjects: "การจัดประสบการณ์การเรียนรู้ระดับปฐมวัย",
    staff_group: "ปฐมวัย",
    sort_order: 3,
    is_active: true,
  },
  {
    id: "staff-4",
    full_name: "นางสาวณิชนันทน์ การบุญ",
    short_name: "ครูณิชนันทน์",
    position: "ครู",
    department: "ครูประจำชั้น ป.1",
    subjects: "ภาษาไทย / สอนประจำชั้น ป.1",
    staff_group: "ประถมศึกษา",
    sort_order: 4,
    is_active: true,
  },
  {
    id: "staff-5",
    full_name: "นางสาวกชกร อรัญวัชน์",
    short_name: "ครูกชกร",
    position: "ครู",
    department: "ครูประจำชั้น ป.2",
    subjects: "ภาษาไทย / ภาษาไทยสร้างสรรค์",
    staff_group: "ประถมศึกษา",
    sort_order: 5,
    is_active: true,
  },
  {
    id: "staff-6",
    full_name: "นางสาวรักชนก โสภักต์",
    short_name: "ครูรักชนก",
    position: "ครู",
    department: "ครูประจำชั้น ป.3",
    subjects: "คอมพิวเตอร์ (วิทยาการคำนวณ) / ศิลปะ",
    staff_group: "ประถมศึกษา",
    sort_order: 6,
    is_active: true,
  },
  {
    id: "staff-7",
    full_name: "นางสาวมณีมัญชุ์ ศาสตร์ทรัพย์",
    short_name: "ครูมณีมัญชุ์",
    position: "ครู",
    department: "ครูประจำชั้น ป.4",
    subjects: "วิทยาศาสตร์และเทคโนโลยี",
    staff_group: "ประถมศึกษา",
    sort_order: 7,
    is_active: true,
  },
  {
    id: "staff-8",
    full_name: "นายณัฐวุฒิ คำจันทร์",
    short_name: "ครูณัฐวุฒิ",
    position: "ครู",
    department: "ครูประจำชั้น ป.5",
    subjects: "สุขศึกษาและพลศึกษา / ลูกเสือ–เนตรนารี",
    staff_group: "ประถมศึกษา",
    sort_order: 8,
    is_active: true,
  },
  {
    id: "staff-9",
    full_name: "นางสาวชมพูนุท บุญอากาศ",
    short_name: "ครูชมพูนุท",
    position: "ครู",
    department: "ครูประจำชั้น ป.6 / หัวหน้างานวิชาการและวัดผล",
    subjects: "ภาษาอังกฤษพื้นฐานและเพิ่มเติม / การงานอาชีพ",
    staff_group: "ประถมศึกษา",
    sort_order: 9,
    is_active: true,
  },
  {
    id: "staff-10",
    full_name: "นางสาวจันทนิภา เขียวละลิ้ม",
    short_name: "ครูจันทนิภา",
    position: "ครู",
    department: "ครูประจำชั้น ป.6",
    subjects: "คณิตศาสตร์ / สังคมศึกษาฯ / ประวัติศาสตร์",
    staff_group: "ประถมศึกษา",
    sort_order: 10,
    is_active: true,
  },
  {
    id: "staff-11",
    full_name: "นางสาวดวงพร หวังอ้อมกลาง",
    short_name: "ครูดวงพร",
    position: "ครูชำนาญการ (ศูนย์การศึกษาพิเศษฯ)",
    department: "ครูศูนย์ฯ ห้องเรียนเรียนรวม (Resource Room)",
    subjects: "การศึกษาพิเศษและห้องเรียนเสริมวิชาการสู่การเรียนรวม",
    staff_group: "ประถมศึกษา",
    sort_order: 11,
    is_active: true,
  },
  {
    id: "staff-12",
    full_name: "เจ้าหน้าที่ธุรการโรงเรียน (กดแก้ไขเพื่อระบุชื่อ)",
    short_name: "ธุรการ",
    position: "เจ้าหน้าที่ธุรการโรงเรียน",
    department: "งานธุรการและสารบรรณโรงเรียน",
    subjects: "บริหารงานเอกสาร สารบรรณ และการประสานงานทั่วไป",
    staff_group: "บุคลากรสนับสนุน",
    sort_order: 12,
    is_active: true,
  },
  {
    id: "staff-13",
    full_name: "นายเอกชัย ปลื้มใจ",
    short_name: "ครูเอก",
    position: "ครูพี่เลี้ยงเด็กพิการ",
    department: "ห้องเรียนเสริมวิชาการสู่การเรียนรวม / ผู้ดูแลระบบดิจิทัล",
    subjects: "ดูแลช่วยเหลือนักเรียนพิเศษและพัฒนาระบบสารสนเทศโรงเรียน",
    staff_group: "บุคลากรสนับสนุน",
    sort_order: 13,
    is_active: true,
  },
  {
    id: "staff-14",
    full_name: "นักการภารโรง (กดแก้ไขเพื่อระบุชื่อ)",
    short_name: "ภารโรง",
    position: "นักการภารโรง",
    department: "งานอาคารสถานที่และภูมิทัศน์โรงเรียน",
    subjects: "ดูแลความสะอาด ความปลอดภัย และบำรุงรักษาอาคารสถานที่",
    staff_group: "บุคลากรสนับสนุน",
    sort_order: 14,
    is_active: true,
  },
];

export const DEFAULT_SLIDES: HubSlide[] = [
  {
    id: "slide-1",
    title: "บรรยากาศโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)",
    subtitle: `สถานศึกษาแห่งความภูมิใจกว่า ${getSchoolAgeYears()} ปี ร่มรื่น ปลอดภัย และเปี่ยมด้วยความร่วมมือจากวัดและชุมชน`,
    badge: "บรรยากาศโรงเรียน",
    image_url: "/images/slides/slide-campus.jpg",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "slide-2",
    title: "ก้าวสู่โรงเรียนยุคดิจิทัล (PONGRAD DIGITAL HUB)",
    subtitle:
      "ยกระดับการบริหารจัดการและการเรียนรู้ด้วยเทคโนโลยีสารสนเทศครบวงจรเพื่อครูและนักเรียน",
    badge: "นวัตกรรมดิจิทัล",
    image_url: "/images/slides/slide-digital.jpg",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "slide-3",
    title: "โรงเรียนวิถีพุทธ • สร้างคนดีเหนือสิ่งอื่นใด",
    subtitle:
      "ปลูกฝังคุณธรรม จริยธรรม และดำเนินชีวิตตามหลักไตรสิกขาอย่างมีความสุขและยั่งยืน",
    badge: "โรงเรียนวิถีพุทธ",
    image_url: "/images/slides/slide-buddhist-way.jpg",
    sort_order: 3,
    is_active: true,
  },
];

export const CATEGORIES = [
  "ทั้งหมด",
  "บริหารวิชาการ",
  "บริหารงานบุคคล/ทั่วไป",
  "การศึกษาพิเศษ",
  "ประชาสัมพันธ์",
  "สื่อการสอน/เครื่องมือ",
] as const;

export const PROJECT_CATEGORIES = CATEGORIES.slice(1);

export const COLOR_STYLES: Record<
  ProjectColor,
  {
    bg: string;
    text: string;
    border: string;
    dot: string;
    badge: string;
    label: string;
  }
> = {
  purple: {
    bg: "bg-purple-100",
    text: "text-purple-700",
    border: "border-purple-200",
    dot: "bg-purple-700",
    badge: "bg-purple-50 text-purple-800 border-purple-200",
    label: "ม่วง",
  },
  pink: {
    bg: "bg-pink-100",
    text: "text-pink-700",
    border: "border-pink-200",
    dot: "bg-pink-600",
    badge: "bg-pink-50 text-pink-800 border-pink-200",
    label: "ชมพู",
  },
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-700",
    border: "border-blue-200",
    dot: "bg-blue-600",
    badge: "bg-blue-50 text-blue-800 border-blue-200",
    label: "น้ำเงิน",
  },
  emerald: {
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-600",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    label: "เขียวมรกต",
  },
  indigo: {
    bg: "bg-indigo-100",
    text: "text-indigo-700",
    border: "border-indigo-200",
    dot: "bg-indigo-600",
    badge: "bg-indigo-50 text-indigo-800 border-indigo-200",
    label: "คราม",
  },
  rose: {
    bg: "bg-rose-100",
    text: "text-rose-700",
    border: "border-rose-200",
    dot: "bg-rose-600",
    badge: "bg-rose-50 text-rose-800 border-rose-200",
    label: "กุหลาบ",
  },
};

export const ICON_OPTIONS = [
  { value: "file-check-2", label: "แผนการสอน / ตรวจนิเทศ" },
  { value: "clipboard-list", label: "ปพ.5 / คะแนน" },
  { value: "calendar-check", label: "ใบลา / ปฏิทิน" },
  { value: "heart-handshake", label: "การศึกษาพิเศษ" },
  { value: "newspaper", label: "จดหมายข่าว / วารสาร" },
  { value: "globe", label: "เว็บไซต์หลัก" },
  { value: "images", label: "คลังภาพกิจกรรม" },
  { value: "gamepad-2", label: "เกม / สื่อการสอน" },
  { value: "file-text", label: "เครื่องมือ PDF" },
  { value: "rocket", label: "โครงการใหม่" },
] as const;

export const DEFAULT_PROJECTS: HubProject[] = [
  {
    id: "proj-plan",
    code: "PONGRAD-PLAN",
    title: "ระบบส่งและนิเทศแผนการสอนออนไลน์",
    description:
      "ระบบส่งแผนการสอน ตรวจนิเทศ และลงนามลายเซ็นอิเล็กทรอนิกส์สำหรับผู้อำนวยการ เชื่อมต่อ Google Drive & LINE",
    category: "บริหารวิชาการ",
    status: "active",
    url: "https://pongrad-plan.vercel.app/",
    icon: "file-check-2",
    color: "purple",
    sort_order: 1,
    is_active: true,
  },
  {
    id: "proj-pp5",
    code: "PONGRAD-PP5",
    title: "ระบบ ปพ.5 ออนไลน์",
    description:
      "เว็บแอปบันทึกคะแนน เวลาเรียน การประเมินคุณลักษณะ และออกรายงาน ปพ.5 มาตรฐานขนาด A4",
    category: "บริหารวิชาการ",
    status: "developing",
    url: "#",
    icon: "clipboard-list",
    color: "pink",
    sort_order: 2,
    is_active: true,
  },
  {
    id: "proj-leave",
    code: "PONGRAD-LEAVE",
    title: "ระบบใบลาครูออนไลน์",
    description:
      "ยื่นใบลา ตรวจสอบโดยงานบุคคล คำนวณสถิติวันลา ลงนามอนุมัติ ผอ. แจ้งเตือนผ่าน LINE และพิมพ์ฟอร์ม A4",
    category: "บริหารงานบุคคล/ทั่วไป",
    status: "ready",
    url: "#",
    icon: "calendar-check",
    color: "blue",
    sort_order: 3,
    is_active: true,
  },
  {
    id: "proj-sped",
    code: "Pongrad SpEd",
    title: "พอร์ทัลงานการศึกษาพิเศษ",
    description:
      "เว็บพอร์ทัลและพอร์ตโฟลิโอติดตามพัฒนาการนักเรียนการศึกษาพิเศษ ดีไซน์ Liquid Glass ทันสมัย",
    category: "การศึกษาพิเศษ",
    status: "active",
    url: "#",
    icon: "heart-handshake",
    color: "pink",
    sort_order: 4,
    is_active: true,
  },
  {
    id: "proj-news",
    code: "PONGRAD-NEWS",
    title: "ระบบสร้างจดหมายข่าวโรงเรียน",
    description:
      "เครื่องมือจัดทำวารสารและสื่อประชาสัมพันธ์กิจกรรมโรงเรียนสำหรับเผยแพร่บนเพจทางการ",
    category: "ประชาสัมพันธ์",
    status: "active",
    url: "#",
    icon: "newspaper",
    color: "rose",
    sort_order: 5,
    is_active: true,
  },
  {
    id: "proj-web",
    code: "PONGRAD-WEB",
    title: "เว็บไซต์หลักโรงเรียน (ส่วนราชการ)",
    description:
      "หน้าเว็บไซต์ข้อมูลพื้นฐาน ประวัติโรงเรียน บุคลากร และข่าวสารประกาศของสถานศึกษา",
    category: "ประชาสัมพันธ์",
    status: "active",
    url: "#",
    icon: "globe",
    color: "purple",
    sort_order: 6,
    is_active: true,
  },
  {
    id: "proj-gallery",
    code: "PONGRAD-GALLERY",
    title: "ระบบคลังภาพกิจกรรมโรงเรียน",
    description:
      "ระบบรวบรวมและจัดหมวดหมู่ภาพถ่ายกิจกรรมของโรงเรียนวัดโป่งแรด (ปคุณวิทยาคาร)",
    category: "ประชาสัมพันธ์",
    status: "active",
    url: "#",
    icon: "images",
    color: "emerald",
    sort_order: 7,
    is_active: true,
  },
  {
    id: "proj-spinner",
    code: "English Letter Spinner",
    title: "เกมวงล้อสื่อการสอนภาษาอังกฤษ A–J",
    description:
      "สื่อการสอนแบบโต้ตอบพร้อมเสียงอ่านออกเสียง เอฟเฟกต์ และโหมดกล้อง AR สำหรับนักเรียน",
    category: "สื่อการสอน/เครื่องมือ",
    status: "active",
    url: "#",
    icon: "gamepad-2",
    color: "indigo",
    sort_order: 8,
    is_active: true,
  },
  {
    id: "proj-pdf",
    code: "PDF Tools By ครูเอก",
    title: "ชุดเครื่องมือจัดการไฟล์ PDF ออฟไลน์",
    description:
      "รวมเครื่องมือรวมไฟล์ แยกหน้า และจัดการเอกสาร PDF บนเบราว์เซอร์โดยไม่ต้องอัปโหลดข้อมูล",
    category: "สื่อการสอน/เครื่องมือ",
    status: "active",
    url: "#",
    icon: "file-text",
    color: "blue",
    sort_order: 9,
    is_active: true,
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    year: "พ.ศ. 2467",
    title: "ก่อตั้งโรงเรียน ณ ศาลาการเปรียญวัดโป่งแรด",
    detail:
      "เปิดทำการสอนครั้งแรกวันที่ 17 มกราคม พ.ศ. 2467 โดยหลวงระงับ ประจันตคาม นายอำเภอเมืองจันทบุรี, ขุนไวย กำนันตำบลพลับพลา และพระอธิการ ถุ่ย ฐิติปญฺโญ เจ้าอาวาสวัดโป่งแรด มีพระภิกษุฝุ่น ผลพฤกษา เป็นครูใหญ่ นายชิน เวชสรรเสริญ เป็นครูน้อย นักเรียนรุ่นแรก 38 คน (ชาย 29 หญิง 9) ม้านั่ง 16 ชุด กระดานดำ 2 แผ่น",
  },
  {
    year: "พ.ศ. 2477–2478",
    title: "สร้างอาคารเรียนแบบ ป.3 หลังแรก (ขนาด 8×24 ม.)",
    detail:
      "พระอธิการ ถุ่ย ฐิติปญฺโญ เจ้าอาวาสวัดโป่งแรด ร่วมกับประชาชนบ้านโป่งแรดก่อสร้างอาคารเรียนแบบ ป.3 ขนาด 8×24 เมตร สูง 3 เมตร มุขกลาง 6×8 เมตร ค่าก่อสร้างประมาณ 25,000 บาท (งบทางราชการ 800 บาท) แล้วเสร็จเปิดใช้ในปี พ.ศ. 2478 และต่อมาในปี 2481–2490 ได้เทคอนกรีตและกั้นฝาชั้นล่างเพิ่มเติม",
  },
  {
    year: "พ.ศ. 2500–2504",
    title: "ขยายห้องเรียนชั้นล่าง และเปิดสอนประถมศึกษาตอนปลาย (ป.5–ป.7)",
    detail:
      "นายจอง ศิริวิสุทธิรัตน์ ครูใหญ่ ร่วมกับนายลออ วรรณทอง ติดต่อขอรับงบประมาณจาก ส.ส.สุรพงษ์ ตรีรัตน์ จำนวน 30,000 บาท และชุมชนสมทบอีกกว่า 20,000 บาท เพื่อกั้นห้องเรียนชั้นล่างจนเสร็จในปี พ.ศ. 2501 และได้รับอนุญาตให้เปิดสอนระดับประถมศึกษาตอนปลาย (ป.5–ป.7) ในปีการศึกษา 2504",
  },
  {
    year: "พ.ศ. 2508–2510",
    title:
      'ก่อสร้างอาคารแบบ 004 และเปิดป้าย "อาคารพิศิษฐ์ราษฎร์นุเคราะห์" (อาคารเรียน 1)',
    detail:
      'พระครูพิศิษฐ์พัฒนากร (บุญรอด จาควนฺโต) คณะครู และชาวบ้านร่วมสร้างอาคารเรียนแบบ 004 ขนาด 10×33 เมตร ค่าก่อสร้างรวม 287,981 บาท (งบกระทรวงศึกษาธิการ 180,000 บาท และชุมชนบริจาค 107,981 บาท) พร้อมจัดพิธีเปิดป้าย "อาคารพิศิษฐ์ราษฎร์นุเคราะห์" เมื่อวันที่ 15 มีนาคม พ.ศ. 2510',
  },
  {
    year: "พ.ศ. 2518–2522",
    title: "สร้างระบบประปา โรงอาหาร สนามบาสเกตบอล และอาคารแบบ 017",
    detail:
      "ได้รับงบประมาณโครงการ พ.ป.ช.ต. สร้างระบบประปาและโรงอาหาร สนามบาสเกตบอล และในปี 2520–2522 ร่วมกับจังหวัดและสโมสรไลออนส์จันทบุรี ก่อสร้างอาคารเรียนแบบ 017 จำนวน 5 ห้องเรียน มูลค่า 600,000 บาท พร้อมชุมชนและศิษย์เก่าสมทบสร้างห้องสมุด เสาธง และปรับปรุงสนามหน้าโรงเรียน",
  },
  {
    year: "พ.ศ. 2540–2545",
    title:
      "รับมอบที่ดิน 200 ตร.ว. ขยายสนามฟุตบอล และสร้างถนนคอนกรีตหน้าอาคารเรียน",
    detail:
      "ปี 2541 ว่าที่ร้อยตรีธีรพงษ์ คำรอด มอบที่ดินเนื้อที่ 200 ตารางวา ให้โรงเรียนขยายสนามฟุตบอลมาตรฐาน และในปี 2545 ได้รับงบประมาณจาก อบจ.จันทบุรี สร้างถนนคอนกรีตเสริมเหล็กหน้าอาคารเรียนความยาว 140 เมตร มูลค่า 296,000 บาท",
  },
  {
    year: "พ.ศ. 2554",
    title: 'พลิกฟื้นโรงเรียนและจัดตั้ง "โครงการศูนย์ปฐมวัยดวงใจแม่"',
    detail:
      'นายมงคล ศรีมหาพรหม ผู้อำนวยการโรงเรียน ร่วมกับคณะกรรมการสถานศึกษา ชุมชน และวิทยาลัยเทคนิคจันทบุรี พลิกฟื้นโรงเรียนในช่วงขาดแคลนครูและปรับปรุงภูมิทัศน์ พร้อมจัดตั้งโครงการเฉลิมพระเกียรติฯ 7 รอบ 84 พรรษา "โครงการศูนย์ปฐมวัยดวงใจแม่" เพื่อยกระดับการจัดการศึกษาระดับปฐมวัย',
  },
  {
    year: "พ.ศ. 2555–2557",
    title: 'ผ่านการประเมิน สมศ. รอบ 3 ระดับ "ดีมาก" และฉลองครบรอบ 90 ปี',
    detail:
      'ปีการศึกษา 2555 โรงเรียนผ่านการประเมินคุณภาพภายนอก รอบที่ 3 จาก สมศ. ในระดับ "ดีมาก" ทั้งระดับปฐมวัยและประถมศึกษา และในปี พ.ศ. 2557 ได้จัดงานฉลองวันสถาปนาโรงเรียนครบรอบ 90 ปี โดยมี พล.ต.อ.ดร.พงศพัศ พงษ์เจริญ และนายกล้าณรงค์ พงษ์เจริญ ศิษย์เก่าเกียรติยศ เป็นผู้นำในการจัดงาน',
  },
  {
    year: "พ.ศ. 2560–2561",
    title:
      "ทอดผ้าป่าเพื่อการศึกษา 1,008,202.25 บาท พัฒนาสภาพแวดล้อมและเรือนพอเพียง",
    detail:
      "นางลัดดาวัลย์ วิเศษะภูติ ผู้อำนวยการโรงเรียน จัดทอดผ้าป่าเพื่อการศึกษาเมื่อวันที่ 9 กันยายน 2560 ได้รับเงินจำนวน 1,008,202.25 บาท พร้อมรับการสนับสนุนพัฒนาสิ่งแวดล้อมและกิจกรรมตามรอยพ่อเรือนพอเพียงจากผู้มีจิตศรัทธา",
  },
  {
    year: "พ.ศ. 2563–2566",
    title: "พัฒนาคุณภาพการศึกษาสู่รางวัลระดับประเทศ ยุค ผอ.เพ็ญจันทร์ กลิ่นขจร",
    detail:
      "ภายใต้การนำของ นางเพ็ญจันทร์ กลิ่นขจร ผู้อำนวยการโรงเรียน คณะครูทำงานเป็นทีมอย่างเป็นระบบ ส่งผลให้สถานศึกษา ผู้บริหาร คณะครู และนักเรียนได้รับรางวัลระดับประเทศเป็นจำนวนมาก เป็นที่ยอมรับของ สพป.จันทบุรี เขต 1",
  },
  {
    year: "พ.ศ. 2567–ปัจจุบัน",
    title: 'ก่อสร้าง "ลานอเนกประสงค์และเสาธงชาติ" และก้าวสู่โรงเรียนยุคดิจิทัล',
    detail:
      'วันที่ 21 ตุลาคม พ.ศ. 2567 ก่อสร้าง "ลานอเนกประสงค์และเสาธงชาติ" บริจาคสร้างโดย ชมรมตระกูลลี้ (โดย นายมนู รัตนสัจธรรม) งบประมาณ 435,000 บาท พร้อมก้าวสู่โรงเรียนยุคดิจิทัลเต็มรูปแบบภายใต้การบริหารของ นางสาวอำพร คงเจริญ (ผอ.โรงเรียน) และพัฒนาระบบ PONGRAD DIGITAL HUB ครบวงจร',
    highlight: true,
  },
];

export const DIRECTORS_DATA: DirectorItem[] = [
  { no: 1, name: "พระฝุ่น ผลพฤกษา", period: "2467", position: "ครูใหญ่" },
  { no: 2, name: "พระกั้ว จันทมาลี", period: "2468", position: "ครูใหญ่" },
  { no: 3, name: "นายเวก สุขิต", period: "2470", position: "ครูใหญ่" },
  { no: 4, name: "นายจวน ฉายสว่าง", period: "2473", position: "ครูใหญ่" },
  { no: 5, name: "พระกั้ว จันทมาลี", period: "2482", position: "ครูใหญ่" },
  { no: 6, name: "นายสะอาด โพธิปัทมะ", period: "2482", position: "ครูใหญ่" },
  {
    no: 7,
    name: "นายจอง ศิริวิสุทธิรัตน์",
    period: "2483",
    position: "ครูใหญ่",
  },
  {
    no: 8,
    name: "นายประจักษ์ เกิดในมงคล",
    period: "2509",
    position: "ครูใหญ่",
  },
  { no: 9, name: "นายประทุม ร่วมสุข", period: "2515", position: "ครูใหญ่" },
  { no: 10, name: "นายสมพล ศิลป์วุฒิ", period: "2518", position: "ครูใหญ่" },
  { no: 11, name: "นายเสงี่ยม สถานดี", period: "2524", position: "ครูใหญ่" },
  {
    no: 12,
    name: "นายสุเทพ ร่วมโพธิ์รี",
    period: "2536",
    position: "อาจารย์ใหญ่",
  },
  {
    no: 13,
    name: "นางอรไท จุลมณฑล",
    period: "2 ต.ค. 2542 – 30 ก.ย. 2553",
    position: "ผู้อำนวยการ",
  },
  {
    no: 14,
    name: "นายมงคล ศรีมหาพรหม",
    period: "23 พ.ย. 2553 – 30 ก.ย. 2559",
    position: "ผู้อำนวยการ",
  },
  {
    no: 15,
    name: "นางลัดดาวัลย์ วิเศษะภูติ",
    period: "22 ธ.ค. 2559 – 24 ก.พ. 2563",
    position: "ผู้อำนวยการ",
  },
  {
    no: 16,
    name: "นางเพ็ญจันทร์ กลิ่นขจร",
    period: "12 พ.ค. 2563 – ก.พ. 2566",
    position: "ผู้อำนวยการ",
  },
  {
    no: 17,
    name: "นางสาวอำพร คงเจริญ",
    period: "18 ม.ค. 2567 – ปัจจุบัน",
    position: "ผู้อำนวยการ",
    current: true,
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    no: 2,
    name: "นางสาวธารารัตน์ สามิภักดิ์",
    type: "ผู้แทนครู",
    role: "กรรมการ",
    icon: "graduation-cap",
  },
  {
    no: 3,
    name: "นายสัญชัย วรรณรังสี",
    type: "ผู้แทนองค์กรชุมชน",
    role: "กรรมการ",
    icon: "building-2",
  },
  {
    no: 4,
    name: "นายเกรียงวุฒิ วรรณทอง",
    type: "ผู้แทน อปท.",
    role: "กรรมการ",
    icon: "landmark",
  },
  {
    no: 5,
    name: "นายประภาศิลป์ ญาติเจริญ",
    type: "ผู้ทรงคุณวุฒิ",
    role: "กรรมการ",
    icon: "award",
  },
  {
    no: 6,
    name: "นางชลธิชา วิริยะ",
    type: "ผู้แทนศิษย์เก่า",
    role: "กรรมการ",
    icon: "heart-handshake",
  },
  {
    no: 7,
    name: "นางจฑารัตน์ ไหลคล้อย",
    type: "ผู้แทนผู้ปกครอง",
    role: "กรรมการ",
    icon: "home",
  },
  {
    no: 8,
    name: "นายโอภาส วงษ์เกษศิริ",
    type: "ผู้แทนพระภิกษุสงฆ์",
    role: "กรรมการ",
    icon: "sun",
  },
  {
    no: 9,
    name: "นางสาวอำพร คงเจริญ",
    type: "ผู้บริหารสถานศึกษา",
    role: "กรรมการและเลขานุการ",
    icon: "file-signature",
    isSecretary: true,
  },
];

export const DEFAULT_BOARD_MEMBERS: HubBoardMember[] = [
  {
    id: "board-1",
    legacy_no: 1,
    name: "นายธีระ วงษ์เจริญ",
    type: "ผู้ทรงคุณวุฒิ",
    role: "ประธานกรรมการ",
    icon: "crown",
    sort_order: 1,
  },
  {
    id: "board-9",
    legacy_no: 9,
    name: "นางสาวอำพร คงเจริญ",
    type: "ผู้บริหารสถานศึกษา",
    role: "กรรมการและเลขานุการ",
    icon: "file-signature",
    sort_order: 2,
  },
  {
    id: "board-2",
    legacy_no: 2,
    name: "นางสาวธารารัตน์ สามิภักดิ์",
    type: "ผู้แทนครู",
    role: "กรรมการ",
    icon: "graduation-cap",
    sort_order: 3,
  },
  {
    id: "board-3",
    legacy_no: 3,
    name: "นายสัญชัย วรรณรังสี",
    type: "ผู้แทนองค์กรชุมชน",
    role: "กรรมการ",
    icon: "building-2",
    sort_order: 4,
  },
  {
    id: "board-4",
    legacy_no: 4,
    name: "นายเกรียงวุฒิ วรรณทอง",
    type: "ผู้แทน อปท.",
    role: "กรรมการ",
    icon: "landmark",
    sort_order: 5,
  },
  {
    id: "board-5",
    legacy_no: 5,
    name: "นายประภาศิลป์ ญาติเจริญ",
    type: "ผู้ทรงคุณวุฒิ",
    role: "กรรมการ",
    icon: "award",
    sort_order: 6,
  },
  {
    id: "board-6",
    legacy_no: 6,
    name: "นางชลธิชา วิริยะ",
    type: "ผู้แทนศิษย์เก่า",
    role: "กรรมการ",
    icon: "heart-handshake",
    sort_order: 7,
  },
  {
    id: "board-7",
    legacy_no: 7,
    name: "นางจฑารัตน์ ไหลคล้อย",
    type: "ผู้แทนผู้ปกครอง",
    role: "กรรมการ",
    icon: "home",
    sort_order: 8,
  },
  {
    id: "board-8",
    legacy_no: 8,
    name: "นายโอภาส วงษ์เกษศิริ",
    type: "ผู้แทนพระภิกษุสงฆ์",
    role: "กรรมการ",
    icon: "sun",
    sort_order: 9,
  },
];
