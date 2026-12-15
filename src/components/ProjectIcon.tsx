import {
  CalendarCheck,
  ClipboardList,
  FileCheck2,
  FileText,
  Gamepad2,
  Globe,
  HeartHandshake,
  Images,
  Newspaper,
  Rocket,
} from "lucide-react";

interface ProjectIconProps {
  name?: string;
  className?: string;
}

export function ProjectIcon({ name, className = "w-6 h-6" }: ProjectIconProps) {
  switch (name) {
    case "file-check-2":
      return <FileCheck2 className={className} />;
    case "clipboard-list":
      return <ClipboardList className={className} />;
    case "calendar-check":
      return <CalendarCheck className={className} />;
    case "heart-handshake":
      return <HeartHandshake className={className} />;
    case "newspaper":
      return <Newspaper className={className} />;
    case "images":
      return <Images className={className} />;
    case "gamepad-2":
      return <Gamepad2 className={className} />;
    case "file-text":
      return <FileText className={className} />;
    case "rocket":
      return <Rocket className={className} />;
    case "globe":
    default:
      return <Globe className={className} />;
  }
}
