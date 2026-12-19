"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export function CopyCodeButton({ code }: { code: string }) {
  const t = useTranslations("home");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Button
        aria-label={t("copyCode")}
        className="h-10 gap-2 px-3"
        onClick={copyCode}
        size="sm"
        variant="secondary"
      >
        {status === "success" ? (
          <Check aria-hidden="true" size={15} />
        ) : (
          <Copy aria-hidden="true" size={15} />
        )}
        {t("copyCode")}
      </Button>
      <p aria-live="polite" className="copy-status" role="status">
        {status === "success"
          ? t("copySuccess")
          : status === "error"
            ? t("copyError")
            : ""}
      </p>
    </>
  );
}
