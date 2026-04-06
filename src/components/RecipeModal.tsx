"use client";

import { useEffect, useRef, useState } from "react";
import { Category, Recipe } from "@/lib/data";

interface Props {
  initial?: Recipe;
  onSave: (r: Recipe) => void;
  onClose: () => void;
}

const CATEGORIES: Category[] = ["主菜", "副菜", "汁物"];

function newId() {
  return Math.random().toString(36).slice(2, 10);
}

export default function RecipeModal({ initial, onSave, onClose }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState<Category>(initial?.category ?? "主菜");
  const [shelfLife, setShelfLife] = useState(initial?.shelfLife ?? 2);
  const [ingredients, setIngredients] = useState<string[]>(initial?.ingredients ?? [""]);
  const [steps, setSteps] = useState<string[]>(initial?.steps ?? [""]);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: initial?.id ?? newId(),
      title: title.trim(),
      category,
      shelfLife,
      ingredients: ingredients.filter((s) => s.trim()),
      steps: steps.filter((s) => s.trim()),
    });
    onClose();
  }

  function updateList(
    list: string[],
    setList: (v: string[]) => void,
    index: number,
    value: string
  ) {
    const next = [...list];
    next[index] = value;
    setList(next);
  }

  function addRow(list: string[], setList: (v: string[]) => void) {
    setList([...list, ""]);
  }

  function removeRow(list: string[], setList: (v: string[]) => void, index: number) {
    setList(list.filter((_, i) => i !== index));
  }

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 overflow-y-auto py-8 px-4"
      onClick={(e) => e.target === backdropRef.current && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl">
        <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-gray-100">
          <h2 className="font-bold text-base">{initial ? "レシピを編集" : "レシピを追加"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">料理名 *</label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="例: 肉じゃが"
              required
            />
          </div>

          {/* Category + ShelfLife */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1">カテゴリ</label>
              <select
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
              >
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="w-28">
              <label className="block text-xs font-medium text-gray-500 mb-1">保存期間（日）</label>
              <input
                type="number"
                min={1}
                max={14}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-400"
                value={shelfLife}
                onChange={(e) => setShelfLife(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">材料</label>
            <div className="space-y-1.5">
              {ingredients.map((ing, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-orange-400"
                    value={ing}
                    onChange={(e) => updateList(ingredients, setIngredients, i, e.target.value)}
                    placeholder={`材料 ${i + 1}`}
                  />
                  {ingredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRow(ingredients, setIngredients, i)}
                      className="text-gray-300 hover:text-red-400 text-lg leading-none px-1"
                    >×</button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addRow(ingredients, setIngredients)}
                className="text-xs text-orange-500 hover:underline mt-1"
              >+ 材料を追加</button>
            </div>
          </div>

          {/* Steps */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">作り方</label>
            <div className="space-y-1.5">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center flex-shrink-0 mt-1.5">{i + 1}</span>
                  <input
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-orange-400"
                    value={step}
                    onChange={(e) => updateList(steps, setSteps, i, e.target.value)}
                    placeholder={`手順 ${i + 1}`}
                  />
                  {steps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRow(steps, setSteps, i)}
                      className="text-gray-300 hover:text-red-400 text-lg leading-none px-1 mt-1"
                    >×</button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addRow(steps, setSteps)}
                className="text-xs text-orange-500 hover:underline mt-1"
              >+ 手順を追加</button>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50"
            >キャンセル</button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium"
            >保存</button>
          </div>
        </form>
      </div>
    </div>
  );
}
