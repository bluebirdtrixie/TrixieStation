import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "metadata" });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "76px",
        color: "#edf4fc",
        background:
          "radial-gradient(ellipse at 75% 40%, #1d3047 0%, #151d28 38%, #0d131c 76%)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", color: "#79b8ff" }}>
        <span style={{ fontSize: "24px", fontWeight: 600 }}>{t("title")}</span>
      </div>
      <div style={{ maxWidth: "900px", display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ fontSize: "58px", fontWeight: 650, lineHeight: 1.12 }}>
          {t("openGraphTitle")}
        </div>
        <div style={{ color: "#a7b8ca", fontSize: "24px", lineHeight: 1.4 }}>
          {t("description")}
        </div>
      </div>
    </div>,
    size,
  );
}
