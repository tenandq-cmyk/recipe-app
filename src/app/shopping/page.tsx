import Link from "next/link";

export const metadata = { title: "買い物リスト | レシピ帳" };

export default function ShoppingPage() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-6">買い物リスト</h1>
      <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
        <span className="text-5xl mb-4">📝</span>
        <p className="text-base font-medium mb-3">この週のプランがありません</p>
        <Link
          href="/plan"
          className="text-sm bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          プラン履歴へ
        </Link>
      </div>
    </div>
  );
}
