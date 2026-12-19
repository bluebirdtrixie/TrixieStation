"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.classList.toggle("light", theme === "light");
  localStorage.setItem("petit-planet-theme", theme);
}

export function ThemeToggle() {
  const t = useTranslations("navigation");
  const theme = useSyncExternalStore(
    (onStoreChange) => {
      const observer = new MutationObserver(onStoreChange);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
      return () => observer.disconnect();
    },
    () => (document.documentElement.classList.contains("light") ? "light" : "dark"),
    () => "dark",
  );

  useEffect(() => {
    const savedTheme = localStorage.getItem("petit-planet-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      applyTheme(savedTheme);
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  }

  return (
    <Button
      aria-label={theme === "dark" ? t("themeLabel") : t("themeLabelLight")}
      className="icon-button"
      onClick={toggleTheme}
      size="icon"
      variant="ghost"
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" className="theme-icon" key="sun" size={17} />
      ) : (
        <Moon aria-hidden="true" className="theme-icon" key="moon" size={17} />
      )}
    </Button>
  );
}
