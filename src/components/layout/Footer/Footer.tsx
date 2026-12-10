import { Container } from "@/components/ui/Container";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div>
          <p className={styles.brand}>Midas Jewellery</p>
          <p className={styles.copy}>
            Handcrafted jewellery made in Greece.
          </p>
        </div>

        <div className={styles.links}>
          <a href="#">Instagram</a>
          <a href="#">Etsy</a>
          <a href="mailto:hello@midasjewellery.com">Email</a>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} Midas Jewellery
        </p>
      </Container>
    </footer>
  );
}