"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";

import { cartService, useCart } from "@/modules/cart/store";
import { cartMoney, cartNumber } from "@/modules/cart/ui/cart-model";
import { HASAN_SABAH_RICE } from "@/modules/shop/shop.data";
import { HomepageOrnament } from "@/modules/site/home/homepage.divider";
import { cookingArticles, type CookingArticle } from "./recipes.articles";
import { RecipesGuide } from "./recipes.guide";
import { styles } from "./recipes.styles";

const benefits = [
  { title: "کشت در دامنه‌های الموت", image: "/imgasico/recipes/Compressed/fields-compressed.webp" },
  { title: "کیفیت ممتاز و عطر طبیعی", image: "/imgasico/recipes/Compressed/quality-compressed.webp" },
  { title: "دست‌چین از شالیزارها", image: "/imgasico/recipes/Compressed/rice-compressed.webp" },
  { title: "ارسال مستقیم", image: "/imgasico/recipes/Compressed/car-compressed.webp", imageClassName: "scale-[1.4]" },
];

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div className={styles.lowerHeading}>
      <span className={styles.flourish}><HomepageOrnament /></span>
      <h2 id={id}>{children}</h2>
      <span className={styles.flourish}><HomepageOrnament /></span>
    </div>
  );
}

function RecipesArticles() {
  const [panel, setPanel] = useState<CookingArticle | "all" | "guide">("all");
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const guideOpen = panel === "guide";
  const articlesOpen = panel === "all";
  const visibleArticles = typeof panel === "string" ? cookingArticles : [panel];

  function openPanel(next: typeof panel) {
    setPanel(next);
    dialog.current?.showModal();
  }

  return (
    <section className={styles.articlePanel} aria-labelledby="cooking-articles">
      <header className={styles.articleHeader}>
        <SectionTitle id="cooking-articles">مطالب و روش‌های پخت برنج</SectionTitle>
        <button type="button" className={styles.outlineAction} onClick={() => openPanel("all")}>مشاهده همه مقالات</button>
      </header>
      <ul className={styles.articleCards}>
        {cookingArticles.map((article) => (
          <li key={article.id}>
            <article className={styles.card}>
              <div className={styles.cardCopy}>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <button type="button" className={styles.recipeButton} onClick={() => openPanel(article)} aria-label={`مطالعهٔ ${article.title}`}>مطالعه مقاله</button>
              </div>
              <div className={styles.cardImage}>
                <Image src={article.image} alt="" fill sizes="(min-width: 64rem) 12vw, (min-width: 44rem) 18vw, 36vw" />
              </div>
            </article>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className={`${styles.dialog} ${guideOpen ? styles.guideDialog : ""}`} aria-labelledby={titleId}>
        <header className={styles.dialogHeader}>
          <h2 id={titleId}>{guideOpen ? "راهنمای تعاملی پخت" : articlesOpen ? "مطالب و روش‌های پخت برنج" : panel.title}</h2>
          <form method="dialog">
            <button type="submit" className={styles.close} aria-label="بستن">×</button>
          </form>
        </header>
        {guideOpen ? <RecipesGuide /> : (
          <div className={styles.articleText}>
            {visibleArticles.map((article) => (
              <article key={article.id}>
                {articlesOpen && <h3>{article.title}</h3>}
                {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </article>
            ))}
            <button type="button" className={styles.recipeButton} onClick={() => setPanel("guide")}>راهنمای تعاملی پخت</button>
          </div>
        )}
      </dialog>
    </section>
  );
}

function FeaturedProduct() {
  const product = HASAN_SABAH_RICE;
  const quantity = useCart()[product.id] ?? 0;
  const orderable = product.inStock !== false;

  return (
    <section aria-labelledby="recipe-product">
      <SectionTitle id="recipe-product">محصولات برتر و اصیل حسن صباح</SectionTitle>
      <article className={`${styles.card} ${styles.featuredProduct}`}>
        <div className={styles.cardCopy}>
          <h3>{product.name}</h3>
          <span className={styles.riceLabel}>{product.weightLabel}</span>
          <p className={styles.productPrice}>{product.price === undefined ? "قیمت روز" : cartMoney(product.price)}</p>
          <button type="button" className={styles.recipeButton} disabled={!orderable || quantity >= 99} onClick={() => cartService.add(product.id)}>
            {orderable ? "افزودن به سبد خرید" : "ناموجود"}
          </button>
          {quantity > 0 && <Link className={styles.cartLink} href="/dashboard/cart">{cartNumber.format(quantity)} عدد در سبد خرید</Link>}
        </div>
        {product.image && (
          <div className={`${styles.cardImage} ${styles.productImage}`}>
            <Image src={product.image} alt="" fill sizes="(min-width: 35rem) 178px, 42vw" />
          </div>
        )}
      </article>
    </section>
  );
}

export function RecipesLower() {
  return (
    <div className={styles.lower}>
      <RecipesArticles />
      <FeaturedProduct />
      <section aria-labelledby="why-hasan-sabah" className="mt-20">
        <SectionTitle id="why-hasan-sabah">چرا برنج حسن صباح؟</SectionTitle>
        <ul className={styles.benefits}>
          {benefits.map(({ title, image, imageClassName }) => (
            <li key={title}>
              <div className={styles.benefitImage}>
                <Image src={image} alt="" fill sizes="88px" className={imageClassName} />
              </div>
              <p>{title}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
