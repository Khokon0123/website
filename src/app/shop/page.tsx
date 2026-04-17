import { Suspense } from "react";
import ShopContent from "./ShopContent";

export const metadata = {
  title: "Shop All Jerseys — KitKing",
  description:
    "Browse all official football jerseys. Filter by league, price, and size.",
};

export default function ShopPage() {
  return (
    <div>
      <Suspense fallback={<ShopSkeleton />}>
        <ShopContent />
      </Suspense>
    </div>
  );
}

function ShopSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 animate-pulse">
      <div className="h-8 w-48 bg-[var(--color-surface)] mb-8" />
      <div className="flex gap-12">
        <div className="w-60 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-4 bg-[var(--color-surface)]" />
          ))}
        </div>
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-[var(--color-surface)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
