"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ShopIcon } from "@/modules/shop/shop.icons";
import { recipeCategories, recipeCollection, tahchin, type FeaturedRecipe, type RecipeCategory } from "./recipes.collection";
import { RecipesHero } from "./recipes.hero";
import { styles } from "./recipes.styles";

const number = new Intl.NumberFormat("fa-IR");

function normalize(value: string) {
  return value.trim().replace(/\u200c/g, " ").replace(/ي/g, "ی").replace(/ك/g, "ک");
}

export function RecipesShowcase() {
  const [category, setCategory] = useState<RecipeCategory>("all");
  const [query, setQuery] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<FeaturedRecipe | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useId();
  const searchWords = normalize(query).split(/\s+/).filter(Boolean);
  const recipes: FeaturedRecipe[] = category === "all" && searchWords.length === 0 ? recipeCollection : [tahchin, ...recipeCollection];
  const results = recipes.filter((recipe) =>
    (category === "all" || recipe.categories.includes(category)) &&
    searchWords.every((word) => normalize(`${recipe.title} ${recipe.description}`).includes(word)),
  );

  function openRecipe(recipe: FeaturedRecipe) {
    setSelectedRecipe(recipe);
    dialog.current?.showModal();
  }

  return (
    <div className={styles.showcase + "mb-10"}>
      <RecipesHero recipe={tahchin} onOpen={() => openRecipe(tahchin)} />
      <section className={styles.catalog} aria-label="دستورهای پخت">
        <div className={styles.toolbar}>
          <div className={styles.categories} role="group" aria-label="دسته‌بندی دستورهای پخت">
            {recipeCategories.map(({ id, label }) => (
              <button type="button" key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>
                {label}
              </button>
            ))}
          </div>
          <label className={styles.search}>
            <ShopIcon name="search" />
            <input
              type="search"
              aria-label="جست‌وجو در دستورهای پخت"
              placeholder="جست‌وجو در میان دستورهای پخت…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        {results.length ? (
          <ul className={styles.cards}>
            {results.map((recipe) => (
              <li key={recipe.id}>
                <article className={styles.card}>
                  <div className={styles.cardCopy}>
                    <h2>{recipe.title}</h2>
                    <p className={styles.riceLabel}>برنج حسن صباح</p>
                    <p className={styles.time}>زمان: {number.format(recipe.minutes)} دقیقه</p>
                    <button type="button" className={styles.recipeButton} onClick={() => openRecipe(recipe)} aria-label={`مشاهدهٔ دستور ${recipe.title}`}>
                      مشاهده دستور
                    </button>
                  </div>
                  <div className={styles.cardImage}>
                    <Image src={recipe.image} alt="" fill sizes="(min-width: 64rem) 12vw, (min-width: 44rem) 18vw, 42vw" />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty} role="status">دستور پختی با این انتخاب پیدا نشد.</p>
        )}
      </section>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby={dialogTitle}>
        <header className={styles.dialogHeader}>
          <h2 id={dialogTitle}>{selectedRecipe?.title ?? "دستور پخت"}</h2>
          <form method="dialog">
            <button type="submit" className={styles.close} aria-label="بستن دستور پخت">×</button>
          </form>
        </header>
        {selectedRecipe && (
          <>
            <p>{selectedRecipe.description}</p>
            <h3>مواد لازم</h3>
            <ul>{selectedRecipe.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
            <h3>مراحل پخت</h3>
            <ol>{selectedRecipe.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </>
        )}
      </dialog>
    </div>
  );
}
