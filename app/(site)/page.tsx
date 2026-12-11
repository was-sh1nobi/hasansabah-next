import { HomepageFeatures } from "@/modules/site/home/homepage.features";
import { HomepageHero } from "@/modules/site/home/homepage.hero";
import { HomepageStory } from "@/modules/site/home/homepage.story";
import { HomepageTable } from "@/modules/site/home/homepage.table";

export default function HomePage() {
  return (
    <main dir="rtl" lang="fa">
      <HomepageHero />
      <HomepageStory />
      <HomepageFeatures />
      <HomepageTable />
    </main>
  );
}
