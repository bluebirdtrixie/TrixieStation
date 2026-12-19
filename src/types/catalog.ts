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
  description?: LocalizedText;
  image: string;
  keywords?: LocalizedText[];
}

export type RecipeIngredient =
  | {
      type: "item";
      itemId: string;
      qty: number;
      raw?: string;
      quality?: string;
    }
  | {
      type: "category";
      category: string;
      qty: number;
      raw?: string;
      quality?: string;
    };

export type RecipeTier = "simple" | "signature" | "banquet" | "secret" | "free";
export type RecipeAppliance = "cooking-pot" | "blender" | "oven";
export type RecipeQuality = "common" | "rare" | "stellar";
export type RecipeCuisine = "hexian" | "norvan" | "taffean";
export type RecipeDishType =
  | "dessert"
  | "drink"
  | "soup"
  | "stew"
  | "main-dish"
  | "stir-fry"
  | "fried-food"
  | "grilled-dish";
export type RecipeFoodCategory = "meat" | "veggie" | "mixed";
export type RecipeEffectLevel = "I" | "II" | "III";

export interface RecipeEffect {
  name: string;
  level: RecipeEffectLevel;
  chance: boolean;
}

export interface RecipeInstructions {
  en: string[];
  id: string[];
  ja: string[];
}

export interface Recipe {
  id: string;
  slug: string;
  name: {
    en: string;
    id: string | null;
    ja: string | null;
  };
  image: string;
  tier: RecipeTier | null;
  unlockLevel: number | null;
  appliance: RecipeAppliance | null;
  quality: RecipeQuality | null;
  cuisine: RecipeCuisine | null;
  dishType: RecipeDishType | null;
  strength: number | null;
  sellPrice: number | null;
  ingredients: RecipeIngredient[];
  likedBy: string[];
  lovedBy: string[];
  verified: boolean;
  unlockMethod: LocalizedText | null;
  notes: string | null;
  dataSource: string | null;
  howToMake: RecipeInstructions;
  foodCategory: RecipeFoodCategory | null;
  effects: RecipeEffect[] | null;
  recipeFrom: string | null;
  detailSource: string | null;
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

export type RecipeItem = Pick<Item, "id" | "slug" | "name" | "image"> & {
  categories?: string[];
};

export interface RecipeIconMap {
  items: Record<string, string>;
  categories: Record<string, string>;
}

export interface Furniture extends SearchableCatalogEntry {
  category: "furniture";
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  style: string;
  colors: string[];
  source: LocalizedText;
}

export type NeighborGender = "female" | "male";

export interface NeighborBirthday {
  month: number;
  day: number;
  status?: "confirmed" | "unverified";
}

export interface NeighborPreference {
  tag: string;
  items: string[];
}

export type NeighborRoutineTime =
  | "morning"
  | "afternoon"
  | "evening"
  | "night";

export interface NeighborRoutineSlot {
  time: NeighborRoutineTime;
  location: LocalizedText;
}

export interface NeighborSignatureRecipe {
  slug: string;
  name: LocalizedText;
  icon: string;
}

export interface Neighbor extends SearchableCatalogEntry {
  category: "neighbors";
  role: LocalizedText;
  likedGifts: string[];
  dislikedGifts: string[];
  alsoKnownAs?: LocalizedText[];
  alias?: string;
  galaxy?: string;
  hasGifting?: boolean;
  gender?: NeighborGender;
  traits?: string[];
  birthday?: NeighborBirthday;
  portrait?: string;
  signatureRecipe?: NeighborSignatureRecipe;
  favoriteGifts?: string[];
  favoriteGiftNames?: LocalizedText[];
  likes?: NeighborPreference[];
  dislikes?: NeighborPreference[];
  routine?: NeighborRoutineSlot[];
  decorations?: string[];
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
