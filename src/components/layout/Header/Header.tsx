import Image from "next/image";

import { Container } from "@/components/ui/Container";

import styles from "./Header.module.css";

const navigation = [
  { label: "Collections", href: "/#collections" },
  { label: "About", href: "/#about" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        {/* A full page load always lands at the top of the home page.
            next/link would keep the scroll position on the home page and
            scroll past the sticky header when coming from other pages. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className={styles.brand}>
          <Image
            src="/images/branding/logo-borderless.png"
            alt=""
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
                {/* Plain anchors keep the browser's native same-page
                    scrolling on the home page. */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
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
