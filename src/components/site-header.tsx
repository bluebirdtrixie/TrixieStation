"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";

const navigationItems = [
  "recipes",
  "animals",
  "items",
  "materials",
  "furniture",
  "neighbors",
  "market",
  "tools",
  "codes",
] as const;

export function SiteHeader() {
  const t = useTranslations("navigation");
  const pathname = usePathname();

  return (
    <header className="site-header page-shell">
      <Link
        aria-label={`${t("brand")} ${t("developmentStatus")} — ${t("home")}`}
        className="brand"
        href="/"
      >
        <Image alt="" height={28} src="/web-icon.png" width={28} />
        <span>{t("brand")}</span>
        <span className="brand-status">{t("developmentStatus")}</span>
      </Link>
      <nav aria-label={t("menuLabel")} className="main-nav">
        {navigationItems.map((item) => {
          const href = `/${item}`;
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              href={href}
              key={item}
            >
              {t(item)}
            </Link>
          );
        })}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
    </header>
  );
}
