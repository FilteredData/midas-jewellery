import { CategoryCard } from "@/components/ui/CategoryCard";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { categories } from "@/data/categories";

import styles from "./Categories.module.css";

export function Categories() {
  return (
    <Section id="collections" className={styles.section}>
      <Container>
        <header className={styles.header}>
          <p className={styles.eyebrow}>CATEGORIES</p>

          <Heading>
            Find Your Next Jewel
          </Heading>
        </header>

        <div className={styles.grid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.name}
              image={category.image}
              href={category.href}
              featured={category.featured}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}