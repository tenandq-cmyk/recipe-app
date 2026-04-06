"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Recipe } from "./data";
import { loadRecipes, saveRecipes } from "./storage";

interface RecipeContextValue {
  recipes: Recipe[];
  addRecipe: (r: Recipe) => void;
  updateRecipe: (r: Recipe) => void;
  deleteRecipe: (id: string) => void;
}

const RecipeContext = createContext<RecipeContextValue | null>(null);

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    setRecipes(loadRecipes());
  }, []);

  function addRecipe(r: Recipe) {
    const next = [...recipes, r];
    setRecipes(next);
    saveRecipes(next);
  }

  function updateRecipe(r: Recipe) {
    const next = recipes.map((x) => (x.id === r.id ? r : x));
    setRecipes(next);
    saveRecipes(next);
  }

  function deleteRecipe(id: string) {
    const next = recipes.filter((x) => x.id !== id);
    setRecipes(next);
    saveRecipes(next);
  }

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe, deleteRecipe }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error("useRecipes must be used inside RecipeProvider");
  return ctx;
}
