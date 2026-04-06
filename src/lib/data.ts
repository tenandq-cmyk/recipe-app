export type Category = "主菜" | "副菜" | "汁物";

export interface Recipe {
  id: string;
  title: string;
  category: Category;
  shelfLife: number;
  ingredients: string[];
  steps: string[];
}

export type IngredientCategory = "肉類" | "魚介類" | "葉物野菜" | "根菜・その他野菜" | "豆腐・卵・加工品" | "乾物・缶詰";

export interface Ingredient {
  name: string;
  storage: "冷蔵" | "常温";
  days: number;
  method: string;
  prep?: string;
}

export interface IngredientGroup {
  category: IngredientCategory;
  items: Ingredient[];
}

export const ingredientGuide: IngredientGroup[] = [
  {
    category: "肉類",
    items: [
      { name: "鶏もも肉", storage: "冷蔵", days: 2, method: "購入後すぐラップで密封", prep: "使う直前に常温に戻す" },
      { name: "鶏むね肉", storage: "冷蔵", days: 2, method: "購入後すぐラップで密封", prep: "使う直前に常温に戻す" },
      { name: "鶏ひき肉", storage: "冷蔵", days: 1, method: "購入当日に使用が理想" },
      { name: "鶏手羽元", storage: "冷蔵", days: 2, method: "ラップで密封して保存" },
      { name: "豚こま切れ", storage: "冷蔵", days: 2, method: "ラップで密封して保存" },
      { name: "豚バラ薄切り", storage: "冷蔵", days: 2, method: "ラップで密封して保存" },
      { name: "豚ひき肉", storage: "冷蔵", days: 1, method: "購入当日に使用が理想" },
      { name: "牛こま切れ", storage: "冷蔵", days: 2, method: "ラップで密封して保存" },
      { name: "ベーコン", storage: "冷蔵", days: 7, method: "開封後は密封袋で保存" },
      { name: "ハム", storage: "冷蔵", days: 5, method: "開封後は密封袋で保存" },
    ],
  },
  {
    category: "魚介類",
    items: [
      { name: "生鮭", storage: "冷蔵", days: 2, method: "ラップで密封して保存", prep: "使う前に塩を振る" },
      { name: "さば切り身", storage: "冷蔵", days: 2, method: "ラップで密封して保存" },
    ],
  },
  {
    category: "葉物野菜",
    items: [
      { name: "ほうれん草", storage: "冷蔵", days: 3, method: "濡れ新聞紙に包み立てて保存" },
      { name: "小松菜", storage: "冷蔵", days: 3, method: "濡れ新聞紙に包み立てて保存" },
      { name: "キャベツ", storage: "冷蔵", days: 14, method: "芯をくり抜き濡れペーパーを詰めて保存" },
      { name: "白菜", storage: "冷蔵", days: 14, method: "新聞紙に包んで立てて保存" },
      { name: "ピーマン", storage: "冷蔵", days: 7, method: "ポリ袋に入れて野菜室で保存" },
    ],
  },
  {
    category: "根菜・その他野菜",
    items: [
      { name: "大根", storage: "冷蔵", days: 7, method: "葉を切り落としラップで保存", prep: "皮付きのまま保存" },
      { name: "にんじん", storage: "冷蔵", days: 14, method: "ポリ袋に入れて野菜室で保存" },
      { name: "じゃがいも", storage: "常温", days: 30, method: "冷暗所で保存。リンゴと一緒に入れると芽が出にくい" },
      { name: "玉ねぎ", storage: "常温", days: 30, method: "風通しの良い冷暗所で保存" },
      { name: "かぼちゃ", storage: "常温", days: 30, method: "カットしたらラップして冷蔵3〜4日" },
      { name: "ごぼう", storage: "常温", days: 7, method: "土付きは新聞紙に包んで冷暗所" },
      { name: "もやし", storage: "冷蔵", days: 2, method: "購入後すぐ水に浸けて保存" },
      { name: "ブロッコリー", storage: "冷蔵", days: 3, method: "花蕾を下に向けて立てて保存" },
    ],
  },
  {
    category: "豆腐・卵・加工品",
    items: [
      { name: "豆腐", storage: "冷蔵", days: 3, method: "開封後は水を張った容器に入れて保存" },
      { name: "卵", storage: "冷蔵", days: 14, method: "尖った方を下にして冷蔵庫で保存" },
      { name: "こんにゃく", storage: "冷蔵", days: 7, method: "開封後はアク抜き水に浸けて保存" },
      { name: "油揚げ", storage: "冷蔵", days: 3, method: "冷凍も可能（1ヶ月）" },
      { name: "なめこ", storage: "冷蔵", days: 3, method: "袋のまま冷蔵。開封後はすぐ使う" },
    ],
  },
  {
    category: "乾物・缶詰",
    items: [
      { name: "ツナ缶", storage: "常温", days: 1095, method: "開封前は常温保存。開封後は容器に移し冷蔵2日" },
      { name: "トマト缶", storage: "常温", days: 1095, method: "開封前は常温保存。開封後は容器に移し冷蔵2日" },
      { name: "切り干し大根", storage: "常温", days: 90, method: "密封袋に入れて冷暗所で保存" },
      { name: "わかめ（乾燥）", storage: "常温", days: 180, method: "密封袋に入れて冷暗所で保存" },
    ],
  },
];

export type ShelfLifeBadge = "red" | "yellow" | "blue" | "green";

export function getShelfLifeBadge(days: number): ShelfLifeBadge {
  if (days <= 2) return "red";
  if (days <= 5) return "yellow";
  if (days <= 7) return "blue";
  return "green";
}

export const STORAGE_KEY = "recipe-app-recipes";
