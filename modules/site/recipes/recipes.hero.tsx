import Image, { type StaticImageData } from "next/image";
import type { FeaturedRecipe } from "./recipes.collection";
import { styles } from "./recipes.styles";

const number = new Intl.NumberFormat("fa-IR");

export function RecipesHero({ recipe, onOpen }: { recipe: FeaturedRecipe & { image: StaticImageData }; onOpen: () => void }) {
  return (
    <section className={styles.hero} aria-labelledby="recipes-hero-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}>دستور پخت ویژه</p>
        <h1 id="recipes-hero-title">{recipe.title}</h1>
        <p className={styles.subtitle}>با برنج حسن صباح</p>
        <ul className={styles.facts} aria-label="مشخصات دستور پخت">
          <li>زمان پخت: {number.format(recipe.minutes)} دقیقه</li>
          <li>سطح: متوسط</li>
          <li>مناسب مهمانی</li>
        </ul>
        <p className={styles.description}>{recipe.description}</p>
        <button type="button" className={styles.recipeButton} onClick={onOpen}>
          <span aria-hidden="true">‹</span>
          مشاهده دستور پخت کامل
        </button>
      </div>
      <Image
        src={recipe.image}
        alt={recipe.title}
        loading="eager"
        sizes="(min-width: 64rem) 38vw, (min-width: 48rem) 46vw, 94vw"
        className={styles.heroImage}
      />
    </section>
  );
}
