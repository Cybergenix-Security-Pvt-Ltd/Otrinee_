import {
  Award,
  BookOpenCheck,
  Building2,
  Cpu,
  FileBadge,
  Newspaper,
} from "lucide-react";

const updateIcons = {
  patent: FileBadge,
  engineering: Cpu,
  products: BookOpenCheck,
  recognition: Award,
  quality: Building2,
  media: Newspaper,
};

export default function UpdateArtwork({ update, compact = false }) {
  const Icon = updateIcons[update.icon] || Cpu;
  return (
    <div className={`update-artwork update-${update.tone}${compact ? " update-artwork-compact" : ""}`} aria-hidden="true">
      <div className="update-art-lines" />
      <span className="update-art-orbit" />
      <span className="update-art-icon"><Icon strokeWidth={1.35} /></span>
      <span className="update-art-label">OTRINEE® <i>/</i> {update.category.toUpperCase()}</span>
    </div>
  );
}
