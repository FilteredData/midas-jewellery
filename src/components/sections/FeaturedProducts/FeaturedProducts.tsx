"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { Container } from "@/components/ui/Container";
import { products } from "@/data/products";

import styles from "./FeaturedProducts.module.css";

const VISIBLE_PRODUCTS = 5;
const SLIDE_INTERVAL = 4000;

function shuffleProducts<T>(items: T[]): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [copy[index], copy[randomIndex]] = [
      copy[randomIndex],
      copy[index],
    ];
  }

  return copy;
}

export function FeaturedProducts() {
  const [orderedProducts, setOrderedProducts] = useState(products);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Shuffle after mount so the server and first client render match;
  // calling Math.random() during render would cause a hydration mismatch.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOrderedProducts(shuffleProducts(products));
  }, []);

  useEffect(() => {
    if (orderedProducts.length === 0) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentIndex(
        (previousIndex) =>
          (previousIndex + 1) % orderedProducts.length
      );
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [orderedProducts.length]);

  if (orderedProducts.length === 0) {
    return null;
  }

  const visibleProducts = Array.from(
    { length: VISIBLE_PRODUCTS + 1 },
    (_, offset) => {
      const productIndex =
        (currentIndex + offset) % orderedProducts.length;

      return orderedProducts[productIndex];
    }
  );

  return (
    <section
      className={styles.section}
      aria-label="Featured jewellery"
    >
      <Container>
        <div className={styles.header}>
          <p>Featured Pieces</p>
          <span>Selected from the collection</span>
        </div>

        <div className={styles.viewport}>
          <div
            key={currentIndex}
            className={styles.track}
          >
            {visibleProducts.map((product, index) => (
              <a
                key={`${product.id}-${currentIndex}-${index}`}
                href={product.href}
                className={styles.product}
              >
                <div className={styles.imageWrapper}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 650px) 44vw, (max-width: 1000px) 24vw, 18vw"
                    className={styles.image}
                  />
                </div>

                <span>{product.name}</span>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}