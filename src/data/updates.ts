import type { LocalizedText } from "@/types/catalog";

export interface AtlasUpdate {
  date: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const atlasUpdates: AtlasUpdate[] = [
  {
    date: "2026-12-10",
    title: {
      en: "A clearer way to browse sample entries",
      id: "Cara yang lebih jelas untuk menjelajahi contoh entri",
      ja: "サンプル項目を見つけやすく整理しました",
    },
    description: {
      en: "Placeholder content is labeled so it won't be mistaken for verified game data.",
      id: "Konten contoh diberi label agar tidak disangka data game terverifikasi.",
      ja: "サンプル情報にはラベルを付け、確認済みの情報と区別しています。",
    },
  },
  {
    date: "2026-11-26",
    title: {
      en: "The multilingual catalog is taking shape",
      id: "Katalog multibahasa mulai disusun",
      ja: "多言語カタログの準備を進めています",
    },
    description: {
      en: "English, Indonesian, and Japanese names can be searched together.",
      id: "Nama dalam bahasa Inggris, Indonesia, dan Jepang bisa dicari bersama.",
      ja: "英語・インドネシア語・日本語の名前をまとめて検索できます。",
    },
  },
  {
    date: "2026-11-12",
    title: {
      en: "A small notebook for your planet",
      id: "Catatan kecil untuk planetmu",
      ja: "あなたの星の小さなノート",
    },
    description: {
      en: "Collection progress will stay in this browser when the toolkit is ready.",
      id: "Progres koleksi akan tersimpan di browser ini saat toolkit tersedia.",
      ja: "ツール公開後、コレクションの進捗はこのブラウザーに保存されます。",
    },
  },
];
