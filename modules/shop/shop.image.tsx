import Image from "next/image";
import { ShopIcon } from "./shop.icons";
import { styles } from "./shop.styles";

export function ShopImage({ src }: { src?: string }) {
  return (
    <div className={styles.productImage}>
      {src ? (
        <Image src={src} alt="" fill sizes="(min-width: 75rem) 270px, (min-width: 64rem) 23vw, (min-width: 34rem) 42vw, 85vw" />
      ) : <ShopIcon name="basket" />}
    </div>
  );
}
