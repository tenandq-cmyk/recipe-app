import { ingredientGuide, getShelfLifeBadge } from "@/lib/data";

export const metadata = { title: "食材ガイド | レシピ帳" };

const badgeClass: Record<ReturnType<typeof getShelfLifeBadge>, string> = {
  red: "bg-red-100 text-red-700",
  yellow: "bg-yellow-100 text-yellow-700",
  blue: "bg-blue-100 text-blue-700",
  green: "bg-green-100 text-green-700",
};

export default function GuidePage() {
  return (
    <div>
      <h1 className="text-xl font-bold mb-6">食材ガイド</h1>
      <div className="space-y-8">
        {ingredientGuide.map((group) => (
          <section key={group.category}>
            <h2 className="text-base font-semibold mb-3 text-gray-700 border-b border-gray-200 pb-1">
              {group.category}
            </h2>
            <div className="space-y-2">
              {group.items.map((item) => {
                const badge = getShelfLifeBadge(item.days);
                return (
                  <div
                    key={item.name}
                    className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-medium text-sm">{item.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                        {item.storage}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeClass[badge]}`}>
                        {item.days >= 30
                          ? `${item.days}日+`
                          : `${item.days}日`}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{item.method}</p>
                    {item.prep && (
                      <p className="text-xs text-gray-400 mt-0.5">🔪 {item.prep}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
