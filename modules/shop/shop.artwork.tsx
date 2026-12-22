"use client";

import Image from "next/image";
import { useState } from "react";
import { styles } from "./shop.styles";

export function ShopArtwork() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={styles.artwork} aria-hidden="true">
      <div className={styles.castle} data-loaded={loaded}>
        <Image
          src="/Shop/Compressed/transparent-shop-tl-compressed.webp"
          alt=""
          fill
          sizes="(min-width: 75rem) 650px, (min-width: 48rem) 48vw, 75vw"
          loading="eager"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className={styles.panicles}>
        <Image src="/images/heritage/rice-panicles.webp" alt="" fill sizes="240px" />
      </div>
    </div>
  );
}
