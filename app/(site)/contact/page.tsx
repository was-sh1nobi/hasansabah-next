import type { Metadata } from "next";
import Image from "next/image";

import contactPhoto from "@/public/Contact/Compressed/contact-compressed.webp";
import { CONTACT_EMAIL } from "@/modules/site/contact/contact.data";
import { ContactForm } from "@/modules/site/contact/contact.form";
import styles from "@/modules/site/contact/contact.module.css";
import { HomepageDivider } from "@/modules/site/home/homepage.divider";

export const metadata: Metadata = {
  title: "تماس با ما | برنج حسن صباح",
  description: "ارتباط با دفتر مرکزی برنج حسن صباح در الموت قزوین برای پرسش، پیشنهاد و سفارش عمده.",
};

const icons = {
  address: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 20 20 0 0 1-8.6-3 20 20 0 0 1-6-6 20 20 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  email: "M3 5h18v14H3z M3 7l9 6 9-6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M12 7v5l3 2",
};

function ContactIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg className={styles.icon} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <main className={styles.page} dir="rtl" lang="fa">
      <header className={styles.intro}>
        <h1>تماس با ما</h1>
        <HomepageDivider className={styles.divider} lineClass="w-10 sm:w-16" />
        <p>برای پرسش، پیشنهاد یا هماهنگی خرید با ما در ارتباط باشید.</p>
      </header>

      <div className={styles.layout}>
        <ContactForm />
        <aside className={styles.info} aria-label="اطلاعات تماس حسن صباح">
          <Image
            src={contactPhoto}
            alt=""
            className={styles.contactPhoto}
            sizes="(min-width: 90rem) 590px, (min-width: 64rem) 40vw, (min-width: 54rem) 48vw, 94vw"
          />
          <div className={styles.office}>
            <div className={styles.infoItem}>
              <ContactIcon name="address" />
              <div>
                <h2>دفتر مرکزی حسن صباح</h2>
                <address>قزوین، منطقهٔ الموت</address>
              </div>
            </div>
            <div className={styles.infoItem}>
              <ContactIcon name="phone" />
              <div>
                <h2>شماره تماس</h2>
                <a href="tel:02833456789" dir="ltr">۰۲۸ ۳۳۴۵ ۶۷۸۹</a>
              </div>
            </div>
          </div>

          <div className={styles.infoGrid}>
            <div className={styles.mapSlot}>
              <ContactIcon name="address" />
              <span>نقشه به زودی....</span>
            </div>
            <div className={styles.infoStack}>
              <div className={styles.infoCard}>
                <ContactIcon name="email" />
                <div>
                  <h2>پست الکترونیکی</h2>
                  <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a>
                </div>
              </div>
              <div className={styles.infoCard}>
                <ContactIcon name="clock" />
                <div>
                  <h2>ساعات پاسخ‌گویی</h2>
                  <p>شنبه تا پنجشنبه، ۸ صبح تا ۶ عصر</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
