import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { faqItems } from "@/data/faq";

import styles from "./FAQ.module.css";

export function FAQ() {
  return (
    <Section id="faq" className={styles.section}>
      <Container className={styles.inner}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>FAQ</p>
          <Heading>Frequently Asked Questions</Heading>
        </header>

        <div className={styles.list}>
          {faqItems.map((item) => (
            <details key={item.id} className={styles.item}>
              <summary>
                <span>{item.question}</span>
                <span className={styles.icon} aria-hidden="true">
                  +
                </span>
              </summary>

              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}