import Image from "next/image";

import styles from "./ProductCard.module.css";

type ProductCardProps = {
  name: string;
  image: string;
  href: string;
};

export function ProductCard({
  name,
  image,
  href,
}: ProductCardProps) {
  return (
    <a href={href} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw"
          className={styles.image}
        />
      </div>

      <div className={styles.info}>
        <h2>{name}</h2>
      </div>
    </a>
  );
}