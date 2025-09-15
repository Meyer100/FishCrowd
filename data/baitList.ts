import { ImageSourcePropType } from "react-native";
import { BaitType } from "../enums/BaitType";

export type BaitItem = {
  name: string;
  image: ImageSourcePropType;
  type: BaitType;
};

export const baitList: BaitItem[] = [
  { name: "Spinner",  image: require("../assets/icons/shared/lureIcon.png"),  type: BaitType.SPINNER },
  { name: "FLY", image: require("../assets/icons/shared/fish.png"), type: BaitType.FLY },
  // add more...
];

// --- Utilities ---

export function searchBait(query: string): BaitItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return baitList;
  return baitList.filter(b => b.name.toLowerCase().includes(q));
}

export function getBaitByType(type?: BaitType | null): BaitItem | undefined {
  if (!type) return undefined;
  return baitList.find(b => b.type === type);
}
