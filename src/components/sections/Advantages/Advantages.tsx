import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { advantages } from "@/data/advantages";

import styles from "./Advantages.module.css";

export function Advantages() {
  return (
    <Section id="about" className={styles.section}>
      <Container>
        <header className={styles.header}>
          <p className={styles.eyebrow}>ADVANTAGES</p>
          <Heading>Why From Us</Heading>
        </header>

        <div className={styles.grid}>
          {advantages.map((advantage) => (
            <article
              key={advantage.id}
              className={`${styles.card} ${
                advantage.highlighted ? styles.highlighted : ""
              }`.trim()}
            >
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>

              {advantage.highlighted && (
                <Button href="#" className={styles.button}>
                  SHOP NOW
                </Button>
              )}
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}