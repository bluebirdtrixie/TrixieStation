export type Locale = "en" | "id" | "ja";

export type LocalizedText = {
  en: string;
  id?: string;
  ja?: string;
};

export type CatalogCategory =
  | "recipes"
  | "fish"
  | "bugs"
  | "shore-dwellers"
  | "items"
  | "furniture"
  | "neighbors"
  | "codes";

export interface SearchableCatalogEntry {
  id: string;
  slug: string;
  category: CatalogCategory;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  keywords?: LocalizedText[];
}

export interface RecipeIngredient {
  itemId: string;
  qty: number;
}

export interface Recipe extends SearchableCatalogEntry {
  category: "recipes";
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  cuisine: "baked" | "drink" | "dessert" | "soup" | "meal";
  ingredients: RecipeIngredient[];
  kitchenware: string;
  likedBy: string[];
}

export type TimeOfDay = "morning" | "afternoon" | "night";
export type Weather = "sunny" | "clear" | "cloudy" | "rainy" | "any";

export interface Animal extends SearchableCatalogEntry {
  category: "fish" | "bugs" | "shore-dwellers";
  type: "fish" | "bug" | "shore-dweller";
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  habitat: string[];
  timeOfDay: TimeOfDay[];
  weather: Weather[];
  sellPrice: number;
}

export interface Item extends SearchableCatalogEntry {
  category: "items";
  type: "material" | "plant" | "item";
  uses: LocalizedText;
  sources: LocalizedText[];
  usedIn: string[];
}

export interface Furniture extends SearchableCatalogEntry {
  category: "furniture";
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  style: string;
  colors: string[];
  source: LocalizedText;
}

export interface Neighbor extends SearchableCatalogEntry {
  category: "neighbors";
  role: LocalizedText;
  likedGifts: string[];
  dislikedGifts: string[];
}

export interface RewardCode {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  code: string;
  status: "active" | "expired";
  endsAt: string | null;
  isPlaceholder: boolean;
}
