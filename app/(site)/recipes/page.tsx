import type { Metadata } from "next";

import { RecipesGuide } from "@/modules/site/recipes/recipes.guide";
import { RecipesHero } from "@/modules/site/recipes/recipes.hero";

export const metadata: Metadata = {
  title: "دستور پخت برنج حسن صباح",
  description:
    "راهنمای دستور پخت برنج ایرانی حسن صباح (هاشمی، محلی الموت و منتخب) متناسب با سبک پذیرایی سفره روزانه، مهمانی خانوادگی و ضیافت رسمی.",
};

export default function RecipesPage() {
  return (
    <main className="text-ink" dir="rtl" lang="fa">
      <RecipesHero />
      <RecipesGuide />
    </main>
  );
}
