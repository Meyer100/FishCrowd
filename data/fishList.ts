// data/fishCatalog.ts
import { ImageSourcePropType } from "react-native";
import { FishType } from "../enums/FishType";

export type FishItem = {
  name: string;
  image: ImageSourcePropType;
  type: FishType;
};

export const fishList: FishItem[] = [
  { name: "Ørred",  image: require("../assets/fish/trout.png"),  type: FishType.TROUT },
  { name: "Pighvar", image: require("../assets/fish/turbot.png"), type: FishType.TURBOT },
  // add more...
];

// --- Utilities ---

export function searchFish(query: string): FishItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return fishList;
  return fishList.filter(f => f.name.toLowerCase().includes(q));
}

export function getFishByType(type?: FishType | null): FishItem | undefined {
  if (!type) return undefined;
  return fishList.find(f => f.type === type);
}
