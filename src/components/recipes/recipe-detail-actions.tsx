"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

export function RecipeDetailActions() {
  const t = useTranslations("recipesPage");
  const [shareMessage, setShareMessage] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareMessage(t("detail.copied"));
    } catch {
      setShareMessage(t("detail.copyError"));
    }
  }

  return (
    <div className="recipe-detail-actions">
      <button className="recipe-button" onClick={() => void copyLink()} type="button">
        <Share2 aria-hidden="true" size={15} />
        {t("detail.share")}
      </button>
      <p aria-live="polite" className="recipe-status-message" role="status">
        {shareMessage}
      </p>
    </div>
  );
}
