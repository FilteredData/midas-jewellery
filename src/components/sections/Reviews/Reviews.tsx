import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { reviews } from "@/data/reviews";

import styles from "./Reviews.module.css";

export function Reviews() {
  return (
    <Section id="reviews" className={styles.section}>
      <Container>
        <header className={styles.header}>
          <p className={styles.eyebrow}>CUSTOMER REVIEWS</p>
          <Heading>What Our Customers Say</Heading>
        </header>

        <div className={styles.grid}>
          {reviews.map((review) => (
            <article key={review.id} className={styles.card}>
              <div
                className={styles.rating}
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {"★".repeat(review.rating)}
              </div>

              <blockquote>{review.text}</blockquote>

              <p className={styles.name}>{review.name}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}