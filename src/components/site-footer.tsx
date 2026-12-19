import { useTranslations } from "next-intl";

export function SiteFooter() {
  const t = useTranslations("footer");

  return (
    <footer className="site-footer page-shell">
      <div>
        <p>{t("disclaimer")}</p>
        <p>{t("notOfficial")}</p>
      </div>
    </footer>
  );
}
