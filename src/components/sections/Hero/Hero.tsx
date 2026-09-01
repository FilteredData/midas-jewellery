import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroContent } from "@/data/hero";

import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>{heroContent.eyebrow}</p>

          <h1 className={styles.title}>
            {heroContent.title.lineOne}
            <br />
            {heroContent.title.lineTwo}
          </h1>

          <p className={styles.description}>
            {heroContent.leftDescription}
          </p>
        </div>

        <div className={styles.visual}>
          <div className={styles.mainProduct}>
            <Image
              src="/images/products/Necklace1.jpg"
              alt="Midas necklace"
              fill
              priority
              sizes="(max-width: 700px) 88vw, (max-width: 1100px) 70vw, 38vw"
              className={styles.productImage}
            />
          </div>

          <div className={styles.accentProduct}>
            <Image
              src="/images/products/Ring1.jpg"
              alt="Midas ring"
              fill
              sizes="(max-width: 700px) 34vw, 14vw"
              className={styles.productImage}
            />
          </div>

          <div className={styles.secondaryProduct}>
            <Image
              src="/images/products/Earring1.jpg"
              alt="Midas earrings"
              fill
              sizes="(max-width: 700px) 38vw, 16vw"
              className={styles.productImage}
            />
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.brandMark} aria-hidden="true">
            <Image
              src="/images/branding/logo-light.png"
              alt=""
              fill
              sizes="16rem"
              className={styles.brandImage}
            />
          </div>

          <p className={styles.description}>
            {heroContent.rightDescription}
          </p>

          <Button href="#collections">{heroContent.cta}</Button>
        </div>
      </Container>
    </section>
  );
}