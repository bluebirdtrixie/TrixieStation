import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";

interface DataCardProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  meta: string;
}

export function DataCard({ href, icon: Icon, title, description, meta }: DataCardProps) {
  return (
    <Link className="data-card" href={href}>
      <span className="data-card-top">
        <span className="data-card-icon">
          <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
        </span>
        <ArrowUpRight aria-hidden="true" className="data-card-arrow" size={16} />
      </span>
      <span className="data-card-title">{title}</span>
      <span className="data-card-description">{description}</span>
      <span className="data-card-meta">{meta}</span>
    </Link>
  );
}
