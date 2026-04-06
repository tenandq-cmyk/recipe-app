import type { Metadata } from "next";
import Link from "next/link";
import { RecipeProvider } from "@/lib/RecipeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "レシピ帳",
  description: "自炊管理アプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-800">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link href="/" className="text-lg font-bold text-orange-500">
              🍳 レシピ帳
            </Link>
            <nav className="flex gap-4 text-sm font-medium text-gray-600">
              <Link href="/" className="hover:text-orange-500 transition-colors">レシピ</Link>
              <Link href="/plan" className="hover:text-orange-500 transition-colors">プラン</Link>
              <Link href="/shopping" className="hover:text-orange-500 transition-colors">買い物</Link>
              <Link href="/guide" className="hover:text-orange-500 transition-colors">食材ガイド</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6">
          <RecipeProvider>{children}</RecipeProvider>
        </main>
      </body>
    </html>
  );
}
