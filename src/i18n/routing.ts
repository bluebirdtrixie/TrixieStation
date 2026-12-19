import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "id", "ja"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: true,
});
