import styles from "./shop.module.css";

export function ShopHero() {
  return (
    <header className={styles.hero}>
      <p className={styles.eyebrow}>فروشگاه آنلاین برنج حسن صباح</p>
      <h1>محصولات و خرید برنج اصل ایرانی</h1>
      <p className={styles.heroDescription}>برنج اصیل و خوش‌عطر حسن صباح، از مزارع الموت برای سفرهٔ شما</p>
    </header>
  );
}
