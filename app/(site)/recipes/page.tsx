import type { Metadata } from "next";

import { RecipesLower } from "@/modules/site/recipes/recipes.lower";
import { RecipesShowcase } from "@/modules/site/recipes/recipes.showcase";

export const metadata: Metadata = {
  title: "دستور پخت برنج حسن صباح",
  description:
    "دستورهای پخت با برنج حسن صباح، از ته‌چین مرغ و زعفران تا باقالی‌پلو، زرشک‌پلو و آلبالوپلو.",
};

export default function RecipesPage() {
  return (
    <main className="text-ink" dir="rtl" lang="fa">
      <RecipesShowcase />
      <RecipesLower />
    </main>
  );
}
