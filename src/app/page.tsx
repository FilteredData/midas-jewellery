import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Section>
        <Container>
          <h1>Midas Jewellery</h1>
          <p>Website coming soon.</p>
        </Container>
      </Section>
    </main>
  );
}