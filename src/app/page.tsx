import { Container } from "../components/ui/Container";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Container>
        <h1>Midas Jewellery</h1>
        <p>Website coming soon.</p>
      </Container>
    </main>
  );
}