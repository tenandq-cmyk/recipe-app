"use client";

import { useState } from "react";
import Link from "next/link";
import { Category } from "@/lib/data";
import { useRecipes } from "@/lib/RecipeContext";
import RecipeModal from "@/components/RecipeModal";

const CATEGORIES: { label: string; value: Category | "all" }[] = [
  { label: "全部", value: "all" },
  { label: "主菜", value: "主菜" },
  { label: "副菜", value: "副菜" },
  { label: "汁物", value: "汁物" },
];

export default function HomePage() {
  const { recipes, addRecipe } = useRecipes();
  const [active, setActive] = useState<Category | "all">("all");
  const [showModal, setShowModal] = useState(false);

  const counts = {
    all: recipes.length,
    主菜: recipes.filter((r) => r.category === "主菜").length,
    副菜: recipes.filter((r) => r.category === "副菜").length,
    汁物: recipes.filter((r) => r.category === "汁物").length,
  };

  const filtered = active === "all" ? recipes : recipes.filter((r) => r.category === active);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              onClick={() => setActive(c.value)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                active === c.value
                  ? "bg-orange-500 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-orange-300"
              }`}
            >
              {c.label}
              {c.value === "all" ? counts.all : counts[c.value as Category]}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="text-sm bg-orange-500 text-white px-3 py-1.5 rounded-lg hover:bg-orange-600 transition-colors font-medium"
        >
          + 追加
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center text-gray-400">
          <span className="text-5xl mb-4">🍳</span>
          <p className="text-base font-medium mb-1">レシピがありません</p>
          <p className="text-sm">「+ 追加」からレシピを登録しよう</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {filtered.map((recipe) => (
            <Link
              key={recipe.id}
              href={`/recipe/${recipe.id}`}
              className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
            >
              <span className="font-medium text-sm leading-snug block">{recipe.title}</span>
              <div className="mt-2 flex gap-1.5 flex-wrap">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    recipe.category === "主菜"
                      ? "bg-orange-100 text-orange-700"
                      : recipe.category === "副菜"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {recipe.category}
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                  {recipe.shelfLife}日持ち
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {showModal && (
        <RecipeModal onSave={addRecipe} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
