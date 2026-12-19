"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";

const navigationItems = [
  "recipes",
  "animals",
  "items",
  "furniture",
  "neighbors",
  "tools",
  "codes",
] as const;

export function SiteHeader() {
  const t = useTranslations("navigation");
  const pathname = usePathname();

  return (
    <header className="site-header page-shell">
      <Link aria-label={`${t("brand")} — ${t("home")}`} className="brand" href="/">
        <span>{t("brand")}</span>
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
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
