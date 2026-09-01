import { Container } from "@/components/ui/Container";
import styles from "./Header.module.css";
import Image from "next/image";

const navigation = [
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
<a href="/" className={styles.brand}>
<Image
  src="/images/branding/logo-borderless.png"
  alt="Midas Jewellery"
  width={42}
  height={42}
  className={styles.logo}
  priority
/>

  <span>Midas Jewellery</span>
</a>

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navigation}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#" className={styles.shopLink}>
          Shop on Etsy
          <span aria-hidden="true">↗</span>
        </a>
      </Container>
    </header>
  );
}