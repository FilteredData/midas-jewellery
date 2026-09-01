import Image from "next/image";
import styles from "./CategoryCard.module.css";

type CategoryCardProps = {
  title: string;
  image: string;
  href: string;
  featured?: boolean;
};

export function CategoryCard({
  title,
  image,
  href,
  featured = false,
}: CategoryCardProps) {
  return (
    <a
      href={href}
      className={`${styles.card} ${featured ? styles.featured : ""}`.trim()}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={`${title} collection`}
          fill
          unoptimized
          sizes={
            featured
              ? "(min-width: 768px) 48vw, 100vw"
              : "(min-width: 768px) 24vw, 100vw"
          }
          className={styles.image}
        />
      </div>

      <div className={styles.footer}>
        <h3>{title}</h3>
      </div>
    </a>
  );
}