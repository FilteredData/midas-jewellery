import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Section>
        <Container>
          <Heading as="h1">Midas Jewellery</Heading>
          <p>Website coming soon.</p>
          <Button href="#">Explore the collection</Button>
        </Container>
      </Section>
    </main>
  );
}