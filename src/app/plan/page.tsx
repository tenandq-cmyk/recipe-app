export const metadata = { title: "週間プラン | レシピ帳" };

export default function PlanPage() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-6">週間プラン履歴</h1>
      <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
        <span className="text-5xl mb-4">📋</span>
        <p className="text-base font-medium mb-1">まだプランがありません</p>
        <p className="text-sm">Claudeに相談して献立を決めよう</p>
      </div>
    </div>
  );
}
