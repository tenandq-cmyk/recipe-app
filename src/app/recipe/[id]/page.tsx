"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRecipes } from "@/lib/RecipeContext";
import RecipeModal from "@/components/RecipeModal";

export default function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { recipes, updateRecipe, deleteRecipe } = useRecipes();
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="text-center py-20 text-gray-400">
        <p className="text-5xl mb-4">🍳</p>
        <p className="mb-4">レシピが見つかりません</p>
        <Link href="/" className="text-orange-500 hover:underline text-sm">← 一覧に戻る</Link>
      </div>
    );
  }

  const categoryColor =
    recipe.category === "主菜"
      ? "bg-orange-100 text-orange-700"
      : recipe.category === "副菜"
      ? "bg-green-100 text-green-700"
      : "bg-blue-100 text-blue-700";

  function handleDelete() {
    if (confirm(`「${recipe!.title}」を削除しますか？`)) {
      deleteRecipe(recipe!.id);
      router.push("/");
    }
  }

  return (
    <div>
      <Link href="/" className="text-sm text-gray-500 hover:text-orange-500 mb-4 inline-block">
        ← レシピ一覧
      </Link>
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-xl font-bold">{recipe.title}</h1>
          <div className="flex gap-2 flex-shrink-0">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoryColor}`}>
              {recipe.category}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-500">
              {recipe.shelfLife}日持ち
            </span>
          </div>
        </div>

        {recipe.ingredients.length > 0 && (
          <section className="mb-6">
            <h2 className="font-semibold text-sm text-gray-500 mb-2 uppercase tracking-wide">材料</h2>
            <ul className="space-y-1.5">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </section>
        )}

        {recipe.steps.length > 0 && (
          <section className="mb-6">
            <h2 className="font-semibold text-sm text-gray-500 mb-2 uppercase tracking-wide">作り方</h2>
            <ol className="space-y-3">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <button
            onClick={() => setShowModal(true)}
            className="text-sm px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600"
          >
            編集
          </button>
          <button
            onClick={handleDelete}
            className="text-sm px-4 py-2 border border-red-200 rounded-lg hover:bg-red-50 text-red-500"
          >
            削除
          </button>
        </div>
      </div>

      {showModal && (
        <RecipeModal
          initial={recipe}
          onSave={updateRecipe}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
